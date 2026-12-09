resource "kubernetes_persistent_volume_claim" "docker_data" {
  metadata {
    name      = "${var.enjaz-force_app_name}-docker-data-pvc"
    namespace = kubernetes_namespace.enjaz-force.metadata.0.name
  }
  spec {
    access_modes = ["ReadWriteOnce"]
    resources {
      requests = {
        storage = var.enjaz-force_docker_data_pvc_requests
      }
    }
    volume_name = kubernetes_persistent_volume.docker_data.metadata.0.name
  }
}
