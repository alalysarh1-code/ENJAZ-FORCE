resource "kubernetes_deployment" "enjaz-force_redis" {
  metadata {
    name      = "${var.enjaz-force_app_name}-redis"
    namespace = kubernetes_namespace.enjaz-force.metadata.0.name

    labels = {
      app = "${var.enjaz-force_app_name}-redis"
    }
  }

  spec {
    replicas = var.enjaz-force_redis_replicas
    selector {
      match_labels = {
        app = "${var.enjaz-force_app_name}-redis"
      }
    }

    strategy {
      type = "RollingUpdate"
      rolling_update {
        max_surge       = "1"
        max_unavailable = "1"
      }
    }

    template {
      metadata {
        labels = {
          app = "${var.enjaz-force_app_name}-redis"
        }
      }

      spec {
        container {
          image = var.enjaz-force_redis_image
          name  = "redis"

          port {
            container_port = 6379
            protocol       = "TCP"
          }

          resources {
            requests = {
              cpu    = "250m"
              memory = "1024Mi"
            }
            limits = {
              cpu    = "500m"
              memory = "2048Mi"
            }
          }
        }
        dns_policy     = "ClusterFirst"
        restart_policy = "Always"
      }
    }
  }
}
