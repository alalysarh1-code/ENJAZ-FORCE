resource "kubernetes_namespace" "enjaz-force" {
  metadata {
    annotations = {
      name = var.enjaz-force_namespace
    }

    name = var.enjaz-force_namespace
  }
}
