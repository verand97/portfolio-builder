from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.core.cache import cache
import requests
from .models import Portfolio, Component, GithubProject
from .serializers import PortfolioSerializer, ComponentSerializer

class PortfolioViewSet(viewsets.ModelViewSet):
    queryset = Portfolio.objects.all()
    serializer_class = PortfolioSerializer

    @action(detail=True, methods=['post'])
    def sync_github(self, request, pk=None):
        portfolio = self.get_object()
        username = portfolio.github_username
        
        if not username:
            return Response({'error': 'GitHub username not set'}, status=status.HTTP_400_BAD_REQUEST)
            
        cache_key = f'github_repos_{username}'
        repos_data = cache.get(cache_key)
        
        if not repos_data:
            response = requests.get(f'https://api.github.com/users/{username}/repos?sort=updated')
            if response.status_code == 200:
                repos_data = response.json()
                cache.set(cache_key, repos_data, 60 * 60) # Cache for 1 hour
            else:
                return Response({'error': 'Failed to fetch from GitHub'}, status=status.HTTP_400_BAD_REQUEST)

        # Update or create projects
        for repo in repos_data[:10]: # Top 10 recent repos
            GithubProject.objects.update_or_create(
                portfolio=portfolio,
                repo_name=repo['name'],
                defaults={
                    'description': repo.get('description', ''),
                    'url': repo['html_url'],
                    'stars': repo['stargazers_count'],
                    'language': repo['language']
                }
            )
            
        return Response({'status': 'sync complete'})

class ComponentViewSet(viewsets.ModelViewSet):
    queryset = Component.objects.all()
    serializer_class = ComponentSerializer
