from django.urls import path
from .views import home, Post_products, Get_Products, Update_Product, Delete_Product

urlpatterns = [
    path("", home),
    path("api/post-products/", Post_products),
    path("api/get-products/", Get_Products),
    path("api/update-product/<int:id>/", Update_Product),
    path("api/delete-product/<int:id>/", Delete_Product),
]
