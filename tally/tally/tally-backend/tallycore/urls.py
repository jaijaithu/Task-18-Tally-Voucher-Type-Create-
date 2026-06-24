from django.urls import path
from . import views

urlpatterns = [
    path('user_registration/', views.user_registration, name='user_registration'),
    path('user_login/', views.user_login, name='user_login'),

    # JJ
    path('get_list_of_group/', views.get_list_of_group),
    path('create_list_of_group/', views.create_list_of_group),
    path('get_list_of_classification/', views.get_list_of_classification),
    path('create_list_of_classification/', views.create_list_of_classification),
    path('create_slab_gst_rate/', views.create_slab_gst_rate),
    path('create_stock_group/', views.create_stock_group),
    path('list_stock_group/', views.list_stock_group),
    path('get_tds_payment_details/', views.get_tds_payment_details),
    path('create_tds_payment_details/', views.create_tds_payment_details),
    path('create_tds_details/', views.create_tds_details),
    path('create_tds_details_history/', views.create_tds_details_history),
    path('get_stock_slab_rate/', views.get_stock_slab_rate),
    path('get_tds_details/', views.get_tds_details),

    # 8/1/2026 JJ
    path('get_group_list/', views.get_group_list),
    path('create_list_group/', views.create_list_group),
    path('create_countries/', views.create_countries),
    path('get_country_list/', views.get_country_list),
    path('create_states/', views.create_states),
    path('get_states_list/', views.get_states_list),
    path('get_transaction_type/', views.get_transaction_type),
    path('get_bank/', views.get_bank),
    path('create_banks/', views.create_banks),
    path('additional_gst_details/', views.additional_gst_details),
    path('create_transaction/', views.create_transaction),
    path('create_ledgers/', views.create_ledgers),
    path('get_all_company/', views.get_all_company),
    path('get_all_ledger/', views.get_all_ledger),
    
    # /
]
