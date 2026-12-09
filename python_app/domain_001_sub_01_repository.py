from .domain_base import BaseDomainRepository
from .domain_001_sub_01_models import Domain001Sub01Entity


class Domain001Sub01Repository(BaseDomainRepository[Domain001Sub01Entity]):
    """In-memory repository for Domain001Sub01Entity records."""
