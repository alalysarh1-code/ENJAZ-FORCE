resource "kubernetes_service" "enjaz-force_server" {
  metadata {
    name      = "${var.enjaz-force_app_name}-server"
    namespace = kubernetes_namespace.enjaz-force.metadata.0.name
  }
  spec {
    selector = {
      app = "${var.enjaz-force_app_name}-server"
    }
    session_affinity = "ClientIP"
    port {
      name        = "http-tcp"
      port        = 3000
      target_port = 3000
    }

    type = "ClusterIP"
  }
}
