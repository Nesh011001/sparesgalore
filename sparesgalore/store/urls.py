from . import views
from django.urls import path, include
from rest_framework import routers

router = routers.DefaultRouter()

router.register('products', views.productviewset, basename='products')
router.register('categories', views.categoryviewset, basename='categories')
router.register('orders', views.orderviewset, basename='orders')
router.register('cart', views.cartviewset, basename='cart')


urlpatterns = [
    path('', views.home, name='home'),
    path('api/', include(router.urls)),
]