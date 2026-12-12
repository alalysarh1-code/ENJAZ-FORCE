resource "kubernetes_service" "enjaz-force_redis" {
  metadata {
    name      = "${var.enjaz-force_app_name}-redis"
    namespace = kubernetes_namespace.enjaz-force.metadata.0.name
  }
  spec {
    selector = {
      app = "${var.enjaz-force_app_name}-redis"
    }
    session_affinity = "ClientIP"
    port {
      port        = 6379
      target_port = 6379
    }

    type = "ClusterIP"
  }
}
