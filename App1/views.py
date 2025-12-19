from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Products

def home(request):
    return render(request, "home.html")

@api_view(["POST"])
def Post_products(request):
    data = request.data

    Products.objects.create(
        Product_name=data.get("p_name"),
        Product_desc=data.get("p_desc"),
        Product_price=data.get("p_price"),
        Product_cat=data.get("p_cat"),
        Product_image=data.get("p_img"),
    )

    return Response({"msg": "Product added successfully!"})


@api_view(["GET"])
def Get_Products(request):
    product = Products.objects.all()
    load_product = []

    for i in product:
        load_product.append({
            "id": i.id,
            "name": i.Product_name,
            "desc": i.Product_desc,
            "price": i.Product_price,
            "cat": i.Product_cat,
            "img": i.Product_image,
        })

    return Response({"msg": "Products fetched", "pro": load_product})


@api_view(["PUT"])
def Update_Product(request, id):
    try:
        product = Products.objects.get(id=id)

        product.Product_name = request.data.get("p_name")
        product.Product_desc = request.data.get("p_desc")
        product.Product_price = request.data.get("p_price")
        product.Product_cat = request.data.get("p_cat")
        product.Product_image = request.data.get("p_img")
        product.save()

        return Response({"msg": "Product updated successfully!"})

    except Products.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)


@api_view(["DELETE"])
def Delete_Product(request, id):
    try:
        product = Products.objects.get(id=id)
        product.delete()
        return Response({"msg": "Product deleted successfully!"})
    except Products.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)
