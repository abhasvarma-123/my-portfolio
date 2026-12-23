from django.db import models

# Create your models here.
class SkillCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)

class Skill(models.Model):
    category = models.ForeignKey(
        SkillCategory,
        on_delete=models.CASCADE,
        related_name='skills'
    )
    name = models.CharField(max_length=100)
    def __str__(self):
        return self.name