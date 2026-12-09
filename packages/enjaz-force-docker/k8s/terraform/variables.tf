######################
# Required Variables #
######################
variable "enjaz-force_pgdb_admin_password" {
  type        = string
  description = "ENJAZ FORCE password for postgres database."
  sensitive   = true
}

variable "enjaz-force_app_hostname" {
  type        = string
  description = "The protocol, DNS fully qualified hostname, and port used to access ENJAZ FORCE in your environment. Ex: https://crm.example.com:443"
}

######################
# Optional Variables #
######################
variable "enjaz-force_app_name" {
  type        = string
  default     = "enjaz-force"
  description = "A friendly name prefix to use for every component deployed."
}

variable "enjaz-force_server_image" {
  type        = string
  default     = "enjaz-force/enjaz-force:latest"
  description = "ENJAZ FORCE server image for the server deployment. This defaults to latest. This value is also used for the workers image."
}

variable "enjaz-force_db_image" {
  type        = string
  default     = "enjaz-force/enjaz-force-postgres-spilo:latest"
  description = "ENJAZ FORCE image for database deployment. This defaults to latest."
}

variable "enjaz-force_server_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the ENJAZ FORCE server deployment. This defaults to 1."
}

variable "enjaz-force_worker_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the ENJAZ FORCE worker deployment. This defaults to 1."
}

variable "enjaz-force_db_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the ENJAZ FORCE database deployment. This defaults to 1."
}

variable "enjaz-force_server_data_mount_path" {
  type        = string
  default     = "/app/packages/enjaz-force-server/.local-storage"
  description = "ENJAZ FORCE mount path for servers application data. Defaults to '/app/packages/enjaz-force-server/.local-storage'."
}

variable "enjaz-force_db_pv_path" {
  type        = string
  default     = ""
  description = "Local path to use to store the physical volume if using local storage on nodes."
}

variable "enjaz-force_server_pv_path" {
  type        = string
  default     = ""
  description = "Local path to use to store the physical volume if using local storage on nodes."
}

variable "enjaz-force_db_pv_capacity" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity provisioned for database persistent volume."
}

variable "enjaz-force_db_pvc_requests" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity reservation for database persistent volume claim."
}

variable "enjaz-force_server_pv_capacity" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity provisioned for server persistent volume."
}

variable "enjaz-force_server_pvc_requests" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity reservation for server persistent volume claim."
}

variable "enjaz-force_namespace" {
  type        = string
  default     = "enjaz-force"
  description = "Namespace for all ENJAZ FORCE resources"
}

variable "enjaz-force_redis_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the ENJAZ FORCE Redis deployment. This defaults to 1."
}

variable "enjaz-force_redis_image" {
  type        = string
  default     = "redis/redis-stack-server:latest"
  description = "ENJAZ FORCE image for Redis deployment. This defaults to latest."
}

variable "enjaz-force_docker_data_mount_path" {
  type        = string
  default     = "/app/docker-data"
  description = "ENJAZ FORCE mount path for servers application data. Defaults to '/app/docker-data'."
}

variable "enjaz-force_docker_data_pv_path" {
  type        = string
  default     = ""
  description = "Local path to use to store the physical volume if using local storage on nodes."
}

variable "enjaz-force_docker_data_pv_capacity" {
  type        = string
  default     = "100Mi"
  description = "Storage capacity provisioned for server persistent volume."
}

variable "enjaz-force_docker_data_pvc_requests" {
  type        = string
  default     = "100Mi"
  description = "Storage capacity reservation for server persistent volume claim."
}
