from django.urls import path

from portfolio.views import SkillCategoryListView

urlpatterns = [
    path('skills/', SkillCategoryListView.as_view(), name='skill-list'),
]