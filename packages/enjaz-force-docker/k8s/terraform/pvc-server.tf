resource "kubernetes_persistent_volume_claim" "server" {
  metadata {
    name      = "${var.enjaz-force_app_name}-server-pvc"
    namespace = kubernetes_namespace.enjaz-force.metadata.0.name
  }
  spec {
    access_modes = ["ReadWriteOnce"]
    resources {
      requests = {
        storage = var.enjaz-force_server_pvc_requests
      }
    }
    volume_name = kubernetes_persistent_volume.server.metadata.0.name
  }
}
