from dataclasses import dataclass

from python_app.domain_base import BaseDomainRepository, serialize_entity, summarize_repository


@dataclass
class SampleEntity:
    field_0: str
    is_active: bool = True


def test_base_domain_repository_crud_and_summary():
    repo: BaseDomainRepository[SampleEntity] = BaseDomainRepository()
    repo.add(SampleEntity("k1", True))
    repo.add(SampleEntity("k2", False))

    assert repo.find_by_field_0("k1") is not None
    assert repo.find_by_field_0("missing") is None
    assert summarize_repository(repo) == {"total": 2, "active": 1, "inactive": 1}
    assert serialize_entity(repo.find_by_field_0("k1")) == {"field_0": "k1", "is_active": True}
    assert repo.delete("k1") is True
    assert repo.delete("k1") is False
