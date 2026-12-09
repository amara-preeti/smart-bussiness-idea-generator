from python_app.personas import build_persona


def test_build_persona_defaults_when_audience_blank():
    persona = build_persona("   ")
    assert persona.name == "Focused Customer"
    assert persona.needs == ("clarity", "convenience", "measurable progress")
    assert persona.buying_signal == "actively seeking a practical solution"


def test_build_persona_ignores_blank_context_and_caps_long_context():
    blank_ctx = build_persona("remote teams", "   ")
    assert len(blank_ctx.needs) == 3

    long_context = "a" * 120
    with_ctx = build_persona("remote teams", long_context)
    assert with_ctx.name == "Remote Teams"
    assert len(with_ctx.needs) == 4
    assert len(with_ctx.needs[-1]) == 80
