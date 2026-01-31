from django.contrib import admin
from .models import Product, Customer, Order, Category
from django.utils.html import format_html
from django.urls import reverse

# Register your models here.
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'price', 'image_tag', 'view_on_site_link')
    search_fields = ('name', 'description')
    list_filter = ('category',)

    def image_tag(self, obj):
        if obj.image:
            return format_html('<img src="{}" width="50" height="50" />'.format(obj.image.url))
        return "No Image"
    image_tag.short_description = 'Image'

    def view_on_site_link(self, obj):
    # This points to your main frontend dashboard
     return format_html('<a href="/" target="_blank">View on Dashboard</a>')



admin.site.register(Category)
admin.site.register(Product, ProductAdmin)
admin.site.register(Customer)
admin.site.register(Order)