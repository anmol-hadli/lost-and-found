# Lost & Found Backend API

## Setup

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Configure environment
Create `.env` file with:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/lost-found
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

### 3. Start MongoDB
Make sure MongoDB is running:
```bash
# Windows
mongod

# Or use MongoDB Atlas cloud connection in MONGO_URI
```

### 4. Run the server
```bash
npm run dev    # Development with nodemon
npm start      # Production
```

Server will run on `http://localhost:5000`

---

## API Endpoints

### Authentication

#### Signup
```
POST /api/auth/signup
Body: { name, email, password }
Response: { success, token, user }
```

#### Login
```
POST /api/auth/login
Body: { email, password }
Response: { success, token, user }
```

#### Get Current User
```
GET /api/auth/me
Headers: Authorization: Bearer <token>
Response: { success, user }
```

---

### Items

#### Create Item (Report Lost/Found)
```
POST /api/items
Headers: Authorization: Bearer <token>
Body: FormData {
  name, type, color, location, date, description, status, image (optional)
}
Response: { success, item }
```

**Status values**: "lost" or "found"
**Type values**: Electronics, Bag, Bottle, Books, ID Card, Keys, Clothing, Other
**Location values**: DBMS Lab, Food Court, MBA Block, Mech Block, Library

#### Get All Items (with filters)
```
GET /api/items?q=search&type=Electronics&location=Library&status=lost
Response: { success, count, items }
```

Query parameters (all optional):
- `q` - Search by name, color, or description
- `type` - Filter by item type
- `location` - Filter by location
- `status` - Filter by status (lost/found)

#### Get Single Item
```
GET /api/items/:id
Response: { success, item }
```

#### Update Item
```
PATCH /api/items/:id
Headers: Authorization: Bearer <token>
Body: FormData { name, type, color, location, date, description, status, image (optional) }
Response: { success, item }
```

#### Delete Item
```
DELETE /api/items/:id
Headers: Authorization: Bearer <token>
Response: { success, message }
```

#### Get My Items
```
GET /api/items/my-items
Headers: Authorization: Bearer <token>
Response: { success, count, items }
```

---

## Frontend Integration

### Store token after login
```javascript
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});
const data = await response.json();
localStorage.setItem('token', data.token);
```

### Use token in requests
```javascript
const token = localStorage.getItem('token');
const response = await fetch('http://localhost:5000/api/items', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData
});
```

### For file uploads
```javascript
const formData = new FormData();
formData.append('name', 'Item name');
formData.append('type', 'Electronics');
formData.append('color', 'Black');
formData.append('location', 'Library');
formData.append('date', '2024-10-25');
formData.append('description', 'Description');
formData.append('status', 'lost');
formData.append('image', fileInput.files[0]);

const response = await fetch('http://localhost:5000/api/items', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` },
  body: formData
});
```

---

## Testing with cURL

### Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"123456"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"123456"}'
```

### Create Item
```bash
curl -X POST http://localhost:5000/api/items \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "name=Black Bag" \
  -F "type=Bag" \
  -F "color=Black" \
  -F "location=Library" \
  -F "date=2024-10-25" \
  -F "description=Lost at library" \
  -F "status=lost" \
  -F "image=@path/to/image.jpg"
```

### Get All Items
```bash
curl http://localhost:5000/api/items
curl "http://localhost:5000/api/items?q=bag&type=Bag&location=Library"
```
