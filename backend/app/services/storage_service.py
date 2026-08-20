from minio import Minio
from app.core.config import settings
import io

class StorageService:
    def __init__(self):
        # Determine if we're running inside docker (minio:9000) or outside (localhost:9000)
        # For simplicity, we just use the endpoint from settings
        endpoint = settings.MINIO_ENDPOINT
        # Remove http:// or https:// if present
        if endpoint.startswith("http://"):
            endpoint = endpoint.replace("http://", "")
        elif endpoint.startswith("https://"):
            endpoint = endpoint.replace("https://", "")
            
        self.client = Minio(
            endpoint,
            access_key=settings.MINIO_ACCESS_KEY,
            secret_key=settings.MINIO_SECRET_KEY,
            secure=False
        )
        self.bucket_name = settings.MINIO_BUCKET

    def upload_file(self, file_bytes: bytes, key: str, content_type: str = "application/octet-stream"):
        self.client.put_object(
            bucket_name=self.bucket_name,
            object_name=key,
            data=io.BytesIO(file_bytes),
            length=len(file_bytes),
            content_type=content_type
        )
        return key

    def get_file(self, key: str) -> bytes:
        response = self.client.get_object(self.bucket_name, key)
        data = response.read()
        response.close()
        response.release_conn()
        return data

    def delete_file(self, key: str):
        self.client.remove_object(self.bucket_name, key)

storage_service = StorageService()
