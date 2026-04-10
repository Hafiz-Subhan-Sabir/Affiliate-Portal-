from django.urls import path

from . import views

urlpatterns = [
    path("api/track/health", views.health),
    path("api/auth/login", views.auth_login),
    path("api/auth/request-otp", views.auth_request_otp),
    path("api/auth/verify-otp", views.auth_verify_otp),
    path("api/track/stats", views.stats),
    path("api/track/click", views.click),
    path("api/track/lead", views.lead),
    path("api/track/sale", views.sale),
    path("api/track/affiliate-visitors", views.affiliate_visitors),
    path("api/track/funnel", views.funnel),
    path("api/track/recent-referrals", views.recent_referrals),
]
