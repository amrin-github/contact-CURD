from django.db import models

# Create your models here.
#contact model
class Contact(models.Model):
    first_name = models.CharField(max_length=20)
    last_name = models.CharField(max_length=20)
    address = models.TextField()
    email = models.EmailField(unique=True)
    phone_number = models.IntegerField(unique=True)

