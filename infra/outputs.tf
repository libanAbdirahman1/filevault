output "AZURE_CLIENT_ID" {
  value = azurerm_user_assigned_identity.github.client_id
}

output "AZURE_TENANT_ID" {
  value = data.azurerm_client_config.current.tenant_id
}

output "app_url" {
  value = "https://${azurerm_container_app.main.ingress[0].fqdn}"
}
