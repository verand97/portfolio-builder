from django.db import models
from django.contrib.auth.models import User
import uuid

class Portfolio(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='portfolio')
    title = models.CharField(max_length=200, default="My Portfolio")
    github_username = models.CharField(max_length=100, blank=True, null=True)
    theme_config = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username}'s Portfolio"

class Component(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='components')
    type = models.CharField(max_length=50) # 'hero', 'about', 'projects', 'gallery'
    order = models.IntegerField(default=0)
    config = models.JSONField(default=dict)
    
    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.type} for {self.portfolio.title}"

class GithubProject(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    portfolio = models.ForeignKey(Portfolio, on_delete=models.CASCADE, related_name='github_projects')
    repo_name = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    url = models.URLField()
    stars = models.IntegerField(default=0)
    language = models.CharField(max_length=50, blank=True, null=True)
    last_synced = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.repo_name
