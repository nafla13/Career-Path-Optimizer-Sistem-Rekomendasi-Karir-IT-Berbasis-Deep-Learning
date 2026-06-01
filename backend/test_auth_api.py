import requests
import json
import time

BASE_URL = "http://localhost:8000/api/v1"

def run_tests():
    print("=== [TESTING] AUTHENTICATION & HISTORY API ===")
    
    # Generate unique email to avoid "Email already registered" error
    unique_email = f"user_{int(time.time())}@example.com"
    password = "secretpassword"
    
    # ── Test 1: Register User ───────────────────────────────────
    print("\n[Test 1] POST /auth/register - Registering unique user...")
    register_payload = {
        "email": unique_email,
        "password": password
    }
    resp = requests.post(f"{BASE_URL}/auth/register", json=register_payload)
    print(f"Status: {resp.status_code}")
    print(f"Response: {resp.json()}")
    assert resp.status_code == 201, "Registration failed"
    print("[OK] Registration succeeded!")

    # ── Test 2: Duplicate Registration ───────────────────────────
    print("\n[Test 2] POST /auth/register - Registering duplicate email (should fail)...")
    resp_dup = requests.post(f"{BASE_URL}/auth/register", json=register_payload)
    print(f"Status: {resp_dup.status_code}")
    print(f"Response: {resp_dup.json()}")
    assert resp_dup.status_code == 400, "Should have failed with duplicate email"
    print("[OK] Duplicate email handled gracefully!")

    # ── Test 3: Login User ──────────────────────────────────────
    print("\n[Test 3] POST /auth/login - Logging in with correct credentials...")
    login_payload = {
        "email": unique_email,
        "password": password
    }
    resp_login = requests.post(f"{BASE_URL}/auth/login", json=login_payload)
    print(f"Status: {resp_login.status_code}")
    login_data = resp_login.json()
    print(f"Response keys: {list(login_data.keys())}")
    assert resp_login.status_code == 200, "Login failed"
    assert "access_token" in login_data, "No access token returned"
    
    token = login_data["access_token"]
    print("[OK] Login succeeded! Token retrieved.")

    # ── Test 4: Get Profile (Protected) ──────────────────────────
    print("\n[Test 4] GET /auth/me - Retrieving profile...")
    headers = {"Authorization": f"Bearer {token}"}
    resp_profile = requests.get(f"{BASE_URL}/auth/me", headers=headers)
    print(f"Status: {resp_profile.status_code}")
    print(f"Response: {resp_profile.json()}")
    assert resp_profile.status_code == 200, "Failed to retrieve profile"
    assert resp_profile.json()["email"] == unique_email, "Email mismatch"
    print("[OK] Profile retrieved successfully!")

    # ── Test 5: Fetch History (Should be empty initially) ────────
    print("\n[Test 5] GET /history - Checking initial history (should be empty)...")
    resp_hist = requests.get(f"{BASE_URL}/history", headers=headers)
    print(f"Status: {resp_hist.status_code}")
    hist_data = resp_hist.json()
    print(f"Response items: {len(hist_data)}")
    assert resp_hist.status_code == 200, "Failed to fetch history"
    assert len(hist_data) == 0, "History should be empty"
    print("[OK] Initial history is indeed empty!")

    # ── Test 6: Analyze with Auth (Should auto-save history) ─────
    print("\n[Test 6] POST /analyze - Analyzing resume with JWT token (auto-saving)...")
    resume_text = "Experienced Python developer skilled in Django, FastAPI, SQL database management, and Git."
    analyze_payload = {
        "resume_text": resume_text,
        "top_k": 3,
        "locale": "en"
    }
    resp_analyze = requests.post(f"{BASE_URL}/analyze", json=analyze_payload, headers=headers)
    print(f"Status: {resp_analyze.status_code}")
    assert resp_analyze.status_code == 200, "Analysis failed"
    analyze_data = resp_analyze.json()
    print(f"Top 1 prediction: {analyze_data['careers'][0]['title']} ({analyze_data['careers'][0]['score']}%)")
    print("[OK] Resume analysis succeeded with auth headers!")

    # ── Test 7: Fetch History again (Should contain 1 item) ──────
    print("\n[Test 7] GET /history - Checking history again (should contain 1 item)...")
    resp_hist_2 = requests.get(f"{BASE_URL}/history", headers=headers)
    print(f"Status: {resp_hist_2.status_code}")
    hist_data_2 = resp_hist_2.json()
    print(f"Response items: {len(hist_data_2)}")
    assert resp_hist_2.status_code == 200, "Failed to fetch history"
    assert len(hist_data_2) == 1, "History should have 1 item"
    
    first_item = hist_data_2[0]
    print(f"History ID: {first_item['id']}")
    print(f"History original text snippet: {first_item['resume_text'][:40]}")
    parsed_pred = json.loads(first_item['prediction_result'])
    print(f"History saved #1 prediction: {parsed_pred['careers'][0]['title']}")
    
    assert first_item["resume_text"] == resume_text, "Resume text mismatch"
    assert parsed_pred["careers"][0]["title"] == analyze_data["careers"][0]["title"], "Prediction mismatch"
    print("[OK] History successfully saved and retrieved from SQLite database!")

    print("\n=== [ALL TESTS PASSED SUCCESSFULLY!] ===")

if __name__ == "__main__":
    run_tests()
