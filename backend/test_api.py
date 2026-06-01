"""Edge case tests for Career Path AI backend."""
import urllib.request
import json

BASE = "http://localhost:8000"

def test(name, payload, expect_ok=True):
    print(f"--- Test: {name} ---")
    try:
        req = urllib.request.Request(
            f"{BASE}/api/v1/analyze",
            data=json.dumps(payload).encode(),
            headers={"Content-Type": "application/json"},
        )
        r = urllib.request.urlopen(req)
        data = json.loads(r.read())
        if expect_ok:
            top = data["careers"][0]
            ms = data["metadata"]["latency_ms"]
            conf = data["confidence_score"]
            print(f"  OK: top={top['title']} ({top['score']}%), confidence={conf}, latency={ms}ms")
            print(f"  careers count: {len(data['careers'])}, breakdown count: {len(data['classificationBreakdown'])}")
        else:
            print(f"  UNEXPECTED OK (should have failed)")
    except urllib.error.HTTPError as e:
        body = json.loads(e.read())
        if not expect_ok:
            print(f"  OK (expected error): HTTP {e.code} - {body['detail']}")
        else:
            print(f"  FAIL: HTTP {e.code} - {body['detail']}")
    except Exception as e:
        print(f"  ERROR: {type(e).__name__}: {e}")

# Test 1: Normal English resume
test("Normal EN resume", {
    "resume_text": "Senior React developer with 5 years experience in TypeScript, Next.js, Redux, GraphQL, responsive design and Figma",
    "top_k": 5,
    "locale": "en",
})

# Test 2: Empty text (should fail 422)
test("Empty text", {"resume_text": "", "top_k": 5}, expect_ok=False)

# Test 3: Very short text (1 word)
test("Very short text (1 word)", {
    "resume_text": "Python",
    "top_k": 3,
    "locale": "en",
})

# Test 4: Indonesian text with locale='id'
test("Indonesian text (locale=id)", {
    "resume_text": "Pengembang Python berpengalaman dengan keahlian Django, FastAPI, dan PostgreSQL",
    "top_k": 3,
    "locale": "id",
})

# Test 5: top_k=1
test("top_k=1", {
    "resume_text": "AWS certified cloud architect with Terraform Kubernetes Docker expertise",
    "top_k": 1,
    "locale": "en",
})

# Test 6: Long resume text
test("Long resume", {
    "resume_text": "Experienced software engineer with over 8 years of professional experience. " * 50,
    "top_k": 5,
    "locale": "en",
})

# Test 7: Health endpoint
print("--- Test: Health Endpoint ---")
try:
    r = urllib.request.urlopen(f"{BASE}/api/v1/health")
    h = json.loads(r.read())
    print(f"  status={h['status']}, engine={h['nlp_engine']}, classes={h['classes']}, vocab={h['vocab_size']}")
except Exception as e:
    print(f"  FAIL: {e}")

print("\n=== All tests done ===")
