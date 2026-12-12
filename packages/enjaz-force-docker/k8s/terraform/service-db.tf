resource "kubernetes_service" "enjaz-force_db" {
  metadata {
    name      = "${var.enjaz-force_app_name}-db"
    namespace = kubernetes_namespace.enjaz-force.metadata.0.name
  }
  spec {
    selector = {
      app = "${var.enjaz-force_app_name}-db"
    }
    session_affinity = "ClientIP"
    port {
      port        = 5432
      target_port = 5432
    }

    type = "ClusterIP"
  }
}
