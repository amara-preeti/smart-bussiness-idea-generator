import json

from python_app.repository import IdeaRepository


def test_repository_reads_versioned_envelope_payload(tmp_path):
    storage = tmp_path / "ideas.json"
    storage.write_text(
        json.dumps(
            {
                "version": 1,
                "items": [
                    {
                        "title": "Envelope Idea",
                        "description": "Loaded from v1 schema",
                        "industry": "Tech",
                        "difficulty": "Easy",
                        "revenue_model": "Service",
                        "next_steps": ["Pilot"],
                    }
                ],
            }
        ),
        encoding="utf-8",
    )
    repo = IdeaRepository(storage)
    items = repo.list()
    assert len(items) == 1
    assert items[0].title == "Envelope Idea"
