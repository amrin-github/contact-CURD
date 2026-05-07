
from django.shortcuts import render
from rest_framework import viewsets

from contact.models import Contact
from contact.serializers import ContactSerializer


# Create your views here.
class ContactView(viewsets.ModelViewSet):
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer
