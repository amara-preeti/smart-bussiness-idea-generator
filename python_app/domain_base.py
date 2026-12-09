from dataclasses import asdict
from typing import Any, Generic, Optional, TypeVar

T = TypeVar("T")


class BaseDomainRepository(Generic[T]):
    """Reusable in-memory domain entity store with key lookup and active counting."""

    def __init__(self) -> None:
        self._storage: list[T] = []

    def add(self, entity: T) -> None:
        self._storage.append(entity)

    def get_all(self) -> list[T]:
        return list(self._storage)

    def find_by_field_0(self, value: str) -> Optional[T]:
        for item in self._storage:
            if getattr(item, "field_0", None) == value:
                return item
        return None

    def delete(self, value: str) -> bool:
        initial = len(self._storage)
        self._storage = [x for x in self._storage if getattr(x, "field_0", None) != value]
        return len(self._storage) < initial

    def count_active(self) -> int:
        return sum(1 for item in self._storage if getattr(item, "is_active", False))


def summarize_repository(repo: BaseDomainRepository[Any]) -> dict[str, int]:
    all_items = repo.get_all()
    active = repo.count_active()
    return {
        "total": len(all_items),
        "active": active,
        "inactive": len(all_items) - active,
    }


def serialize_entity(entity: Any) -> dict[str, Any]:
    if hasattr(entity, "to_dict"):
        return entity.to_dict()
    return asdict(entity)


def validate_required_fields(entity: Any, fields: tuple[str, ...] = ("field_0", "created_at")) -> bool:
    """Return True when all required string attributes on a domain entity are truthy."""
    return all(bool(getattr(entity, name, "")) for name in fields)
