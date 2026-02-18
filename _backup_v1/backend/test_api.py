import requests
import time
import sys

BASE_URL = "http://127.0.0.1:8000"

def test_health():
    print("Testing Health Check...")
    try:
        response = requests.get(f"{BASE_URL}/health")
        assert response.status_code == 200
        assert response.json() == {"status": "ok"}
        print("Health Check Passed!")
    except Exception as e:
        print(f"Health Check Failed: {e}")
        sys.exit(1)

def test_contacts():
    print("\nTesting Contacts...")
    # Create
    contact_data = {"name": "John Doe", "email": "john@example.com", "phone": "1234567890"}
    response = requests.post(f"{BASE_URL}/contacts/", json=contact_data)
    assert response.status_code == 200
    contact = response.json()
    assert contact["name"] == "John Doe"
    contact_id = contact["id"]
    print("Create Contact Passed!")

    # Read
    response = requests.get(f"{BASE_URL}/contacts/{contact_id}")
    assert response.status_code == 200
    assert response.json()["id"] == contact_id
    print("Read Contact Passed!")

    # Update
    updated_data = {"name": "John Doe Updated", "email": "john@example.com", "phone": "1234567890"}
    response = requests.put(f"{BASE_URL}/contacts/{contact_id}", json=updated_data)
    assert response.status_code == 200
    assert response.json()["name"] == "John Doe Updated"
    print("Update Contact Passed!")

    # Delete
    response = requests.delete(f"{BASE_URL}/contacts/{contact_id}")
    assert response.status_code == 200
    
    # Verify Delete
    response = requests.get(f"{BASE_URL}/contacts/{contact_id}")
    assert response.status_code == 404
    print("Delete Contact Passed!")

def test_deals():
    print("\nTesting Deals...")
    # Create
    deal_data = {"title": "Big Deal", "value": 1000.0, "stage": "New"}
    response = requests.post(f"{BASE_URL}/deals/", json=deal_data)
    assert response.status_code == 200
    deal = response.json()
    deal_id = deal["id"]
    print("Create Deal Passed!")

    # Read
    response = requests.get(f"{BASE_URL}/deals/{deal_id}")
    assert response.status_code == 200
    print("Read Deal Passed!")

    # Update
    updated_data = {"title": "Big Deal Won", "value": 1000.0, "stage": "Won"}
    response = requests.put(f"{BASE_URL}/deals/{deal_id}", json=updated_data)
    assert response.status_code == 200
    assert response.json()["stage"] == "Won"
    print("Update Deal Passed!")

    # Delete
    response = requests.delete(f"{BASE_URL}/deals/{deal_id}")
    assert response.status_code == 200
    print("Delete Deal Passed!")

def test_tasks():
    print("\nTesting Tasks...")
    # Create
    task_data = {"description": "Follow up", "due_date": "2023-12-31", "status": "Pending"}
    response = requests.post(f"{BASE_URL}/tasks/", json=task_data)
    assert response.status_code == 200
    task = response.json()
    task_id = task["id"]
    print("Create Task Passed!")

    # Read
    response = requests.get(f"{BASE_URL}/tasks/{task_id}")
    assert response.status_code == 200
    print("Read Task Passed!")

    # Update
    updated_data = {"description": "Follow up done", "due_date": "2023-12-31", "status": "Completed"}
    response = requests.put(f"{BASE_URL}/tasks/{task_id}", json=updated_data)
    assert response.status_code == 200
    assert response.json()["status"] == "Completed"
    print("Update Task Passed!")

    # Delete
    response = requests.delete(f"{BASE_URL}/tasks/{task_id}")
    assert response.status_code == 200
    print("Delete Task Passed!")

if __name__ == "__main__":
    # Wait for server to start
    print("Waiting for server to start...")
    time.sleep(5)
    test_health()
    test_contacts()
    test_deals()
    test_tasks()
    print("\nAll Tests Passed!")
