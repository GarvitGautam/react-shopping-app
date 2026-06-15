from django.urls import path
import testapp.views as views


urlpatterns = [
    path('index',views.index,name='index'),
    path('html',views.index_html, name='index_html')
]
