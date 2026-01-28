from django.shortcuts import render
from rest_framework import viewsets
from .models import Product, Category, Order, cart
from .serializers import ProductSerializer, CategorySerializer, OrderSerializer, CartSerializer
from rest_framework import filters
# Create your views here.

def home(request):
    return render(request, 'store/home.html')

class productviewset(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    filter_backends = [filters.SearchFilter,filters.OrderingFilter]
    search_fields = ['name', 'description']
    ordering_fields = ['price', 'name']

    def get_queryset(self):
        queryset = Product.objects.all().order_by('id')
        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category__name__iexact=category)
        return queryset


class categoryviewset(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class orderviewset(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

class cartviewset(viewsets.ModelViewSet):
    queryset = cart.objects.all()
    serializer_class = CartSerializer
