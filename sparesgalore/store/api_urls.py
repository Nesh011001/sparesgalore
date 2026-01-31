from django.urls import path
from .api_views import products_api, categories_api, orders_api

app_name = 'store'



urlpatterns = [
    path('categories/', categories_api, name='categories_api'),
    path('products/', products_api, name='products_api'),
    path('orders/', orders_api, name='orders_api'),
]