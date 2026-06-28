from rest_framework import serializers
from .models import Portfolio, Component, GithubProject

class ComponentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Component
        fields = '__all__'

class GithubProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = GithubProject
        fields = '__all__'

class PortfolioSerializer(serializers.ModelSerializer):
    components = ComponentSerializer(many=True, read_only=True)
    github_projects = GithubProjectSerializer(many=True, read_only=True)

    class Meta:
        model = Portfolio
        fields = ['id', 'title', 'github_username', 'theme_config', 'components', 'github_projects', 'created_at', 'updated_at']
