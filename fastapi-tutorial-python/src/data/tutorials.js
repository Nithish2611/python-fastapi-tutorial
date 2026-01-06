export const tutorials = [
  {
    id: 1,
    title: "What is FastAPI and why is it popular?",
    category: "Getting Started",
    content: {
      question: "What is FastAPI and why is it popular?",
      answer: "FastAPI is a modern, fast web framework for building APIs with Python. It's popular because:\n\nHigh performance (comparable to Node.js and Go)\nAutomatic API documentation (Swagger UI)\nBuilt-in data validation using Pydantic\nType hints support\nEasy to learn and use",
      explanation: "FastAPI oru modern Python framework da. Idhu romba fast-aa work pannum, Node.js mari performance irukum. Main specialty ennaana, nee code ezhudhi mudichathum automatic-aa documentation generate agidum (Swagger UI la). Plus, data validation ellam built-in-aa irukum, so nee separate-aa check panna vendam. Type hints use pannalaam, adhunala bugs kammi aagum."
    }
  },
  {
    id: 2,
    title: "How do you create a basic FastAPI application?",
    category: "Getting Started",
    content: {
      question: "How do you create a basic FastAPI application?",
      answer: "pythonfrom fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get(\"/\")\ndef read_root():\n    return {\"message\": \"Hello World\"}\n\n@app.get(\"/items/{item_id}\")\ndef read_item(item_id: int):\n    return {\"item_id\": item_id}\nRun with: uvicorn main:app --reload",
      code: "from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get(\"/\")\ndef read_root():\n    return {\"message\": \"Hello World\"}\n\n@app.get(\"/items/{item_id}\")\ndef read_item(item_id: int):\n    return {\"item_id\": item_id}",
      runCommand: "uvicorn main:app --reload",
      explanation: "First, FastAPI-ya import pannu. Aprom app = FastAPI() create pannu. Endpoints create panna @app.get() or @app.post() decorators use pannu. Path parameters-ah curly braces {} kulla podunga. Type hints (item_id: int) mandatory illa, but highly recommended. Uvicorn-oda project-ah run pannunga, --reload flag potta code change pannumbodhu automatic-aa restart aagum.\n\nIntermediate Level Questions"
    }
  },
  {
    id: 3,
    title: "What is Pydantic and how is it used in FastAPI?",
    category: "Pydantic & Validation",
    content: {
      question: "What is Pydantic and how is it used in FastAPI?",
      answer: "Pydantic is a data validation library used for request/response models in FastAPI.\npythonfrom pydantic import BaseModel\n\nclass User(BaseModel):\n    name: str\n    email: str\n    age: int\n\n@app.post(\"/users/\")\ndef create_user(user: User):\n    return {\"user\": user.name, \"email\": user.email}",
      code: "from pydantic import BaseModel\n\nclass User(BaseModel):\n    name: str\n    email: str\n    age: int\n\n@app.post(\"/users/\")\ndef create_user(user: User):\n    return {\"user\": user.name, \"email\": user.email}",
      explanation: "Pydantic oru validation library. Idhu automatic-aa data validate pandrum. Nee BaseModel inherit panni class create pannunga. Anga data type specify pannunga (str, int, etc.). Ippadi panna user wrong data anuppuna automatic-aa error return pannidum. Example: age field-ku string anuppuna \"validation error\" kudukum. Idhu database-ku munadiye data-va clean pannidum, so security romba nalla irukum."
    }
  },
  {
    id: 4,
    title: "Explain Path Parameters vs Query Parameters with examples.",
    category: "Request Handling",
    content: {
      question: "Explain Path Parameters vs Query Parameters with examples.",
      answer: "python# Path Parameter - Required, part of URL\n@app.get(\"/users/{user_id}\")\ndef get_user(user_id: int):\n    return {\"user_id\": user_id}\n# URL: /users/123\n\n# Query Parameter - Optional, after ?\n@app.get(\"/items/\")\ndef get_items(skip: int = 0, limit: int = 10):\n    return {\"skip\": skip, \"limit\": limit}\n# URL: /items/?skip=5&limit=20",
      code: "# Path Parameter - Required, part of URL\n@app.get(\"/users/{user_id}\")\ndef get_user(user_id: int):\n    return {\"user_id\": user_id}\n# URL: /users/123\n\n# Query Parameter - Optional, after ?\n@app.get(\"/items/\")\ndef get_items(skip: int = 0, limit: int = 10):\n    return {\"skip\": skip, \"limit\": limit}\n# URL: /items/?skip=5&limit=20",
      explanation: "Path Parameters: URL-oda part, mandatory (required). Example: /users/123 - inga 123 is path parameter. User ID mari unique values-kku use pannunga.\nQuery Parameters: URL-ku aprm ? mark pottu varuum. Optional-aa irukum, default values kudukalam. Filtering, pagination-ku use pannunga. Example: /items/?skip=5&limit=20 - inga skip & limit query parameters. User anupala default values use aagidum.\nKey difference: Path = URL-la irukum (mandatory), Query = URL-ku aprm ? mark-oda varuum (optional)."
    }
  },
  {
    id: 5,
    title: "How do you handle database operations in FastAPI?",
    category: "Database Basics",
    content: {
      question: "How do you handle database operations in FastAPI?",
      answer: "pythonfrom sqlalchemy import create_engine, Column, Integer, String\nfrom sqlalchemy.ext.declarative import declarative_base\nfrom sqlalchemy.orm import sessionmaker\n\nDATABASE_URL = \"postgresql://user:password@localhost/dbname\"\nengine = create_engine(DATABASE_URL)\nSessionLocal = sessionmaker(bind=engine)\nBase = declarative_base()\n\nclass User(Base):\n    __tablename__ = \"users\"\n    id = Column(Integer, primary_key=True, index=True)\n    name = Column(String)\n    email = Column(String, unique=True)\n\n# Dependency\ndef get_db():\n    db = SessionLocal()\n    try:\n        yield db\n    finally:\n        db.close()\n\n@app.post(\"/users/\")\ndef create_user(user: UserCreate, db: Session = Depends(get_db)):\n    db_user = User(name=user.name, email=user.email)\n    db.add(db_user)\n    db.commit()\n    db.refresh(db_user)\n    return db_user",
      code: "from sqlalchemy import create_engine, Column, Integer, String\nfrom sqlalchemy.ext.declarative import declarative_base\nfrom sqlalchemy.orm import sessionmaker\n\nDATABASE_URL = \"postgresql://user:password@localhost/dbname\"\nengine = create_engine(DATABASE_URL)\nSessionLocal = sessionmaker(bind=engine)\nBase = declarative_base()\n\nclass User(Base):\n    __tablename__ = \"users\"\n    id = Column(Integer, primary_key=True, index=True)\n    name = Column(String)\n    email = Column(String, unique=True)\n\n# Dependency\ndef get_db():\n    db = SessionLocal()\n    try:\n        yield db\n    finally:\n        db.close()\n\n@app.post(\"/users/\")\ndef create_user(user: UserCreate, db: Session = Depends(get_db)):\n    db_user = User(name=user.name, email=user.email)\n    db.add(db_user)\n    db.commit()\n    db.refresh(db_user)\n    return db_user",
      explanation: "SQLAlchemy use panni database-oda connect pannunga. create_engine use panni connection create pannunga. SessionLocal - idhu database session manage pannum. Base - idhu models create panna use aagum.\nModels create panna Base inherit pannu, __tablename__ specify pannu. Columns define pannu data types-oda.\nImportant concept - Dependency Injection: get_db() function database session-ah handle pannum. Idhu automatic-aa open panni close pandrum (try-finally la). API function-la Depends(get_db) use panna, FastAPI automatic-aa database session pass pannidum.\nCRUD operations: db.add() - insert, db.commit() - save changes, db.refresh() - latest data get pannuradhu.\n\nAdvanced Level Questions"
    }
  },
  {
    id: 6,
    title: "Explain JWT Authentication implementation in FastAPI.",
    category: "Authentication & Security",
    content: {
      question: "Explain JWT Authentication implementation in FastAPI.",
      answer: "pythonfrom fastapi import Depends, HTTPException, status\nfrom fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm\nfrom jose import JWTError, jwt\nfrom passlib.context import CryptContext\nfrom datetime import datetime, timedelta\n\nSECRET_KEY = \"your-secret-key\"\nALGORITHM = \"HS256\"\nACCESS_TOKEN_EXPIRE_MINUTES = 30\n\npwd_context = CryptContext(schemes=[\"bcrypt\"])\noauth2_scheme = OAuth2PasswordBearer(tokenUrl=\"token\")\n\ndef create_access_token(data: dict):\n    to_encode = data.copy()\n    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)\n    to_encode.update({\"exp\": expire})\n    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)\n    return encoded_jwt\n\ndef verify_token(token: str = Depends(oauth2_scheme)):\n    try:\n        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])\n        username: str = payload.get(\"sub\")\n        if username is None:\n            raise HTTPException(status_code=401)\n        return username\n    except JWTError:\n        raise HTTPException(status_code=401)\n\n@app.post(\"/token\")\ndef login(form_data: OAuth2PasswordRequestForm = Depends()):\n    # Verify user credentials\n    user = authenticate_user(form_data.username, form_data.password)\n    if not user:\n        raise HTTPException(status_code=401, detail=\"Invalid credentials\")\n    \n    access_token = create_access_token(data={\"sub\": user.username})\n    return {\"access_token\": access_token, \"token_type\": \"bearer\"}\n\n@app.get(\"/users/me\")\ndef read_users_me(current_user: str = Depends(verify_token)):\n    return {\"username\": current_user}",
      code: "from fastapi import Depends, HTTPException, status\nfrom fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm\nfrom jose import JWTError, jwt\nfrom passlib.context import CryptContext\nfrom datetime import datetime, timedelta\n\nSECRET_KEY = \"your-secret-key\"\nALGORITHM = \"HS256\"\nACCESS_TOKEN_EXPIRE_MINUTES = 30\n\npwd_context = CryptContext(schemes=[\"bcrypt\"])\noauth2_scheme = OAuth2PasswordBearer(tokenUrl=\"token\")\n\ndef create_access_token(data: dict):\n    to_encode = data.copy()\n    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)\n    to_encode.update({\"exp\": expire})\n    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)\n    return encoded_jwt\n\ndef verify_token(token: str = Depends(oauth2_scheme)):\n    try:\n        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])\n        username: str = payload.get(\"sub\")\n        if username is None:\n            raise HTTPException(status_code=401)\n        return username\n    except JWTError:\n        raise HTTPException(status_code=401)\n\n@app.post(\"/token\")\ndef login(form_data: OAuth2PasswordRequestForm = Depends()):\n    # Verify user credentials\n    user = authenticate_user(form_data.username, form_data.password)\n    if not user:\n        raise HTTPException(status_code=401, detail=\"Invalid credentials\")\n    \n    access_token = create_access_token(data={\"sub\": user.username})\n    return {\"access_token\": access_token, \"token_type\": \"bearer\"}\n\n@app.get(\"/users/me\")\ndef read_users_me(current_user: str = Depends(verify_token)):\n    return {\"username\": current_user}",
      explanation: "JWT (JSON Web Token) - idhu user authentication-ku use aagum. Password mari ellaa request-layum anuppadhukku badil, one-time token generate panni anupuvom.\nFlow purinjikonga:\n\nLogin: User username + password anuppuvan\nToken Generate: Server password check panni, correct-aa irundhaa JWT token create pannum\nToken Return: Token-ah user-ku return pannum\nProtected Routes: User indha token-ah header-la anuppuvan (Authorization: Bearer <token>)\nVerification: Server token-ah decode panni verify pannum\n\nKey Concepts:\n\nSECRET_KEY: Token encrypt/decrypt panna use aagiradhu, idhu secret-aa vekanum\nALGORITHM: \"HS256\" - encryption algorithm\ntimedelta: Token-ku expiry time set pannuradhu (30 mins)\npwd_context: Password-ah hash panna use pannuradhu (bcrypt algorithm)\nOAuth2PasswordBearer: Token-ah extract panna helper\n\nSecurity Tips:\n\nPassword-ah plain text-la store panna kudaadhu, hash pannunga\nToken expiry time set pannunga\nHTTPS use pannunga production-la\nSECRET_KEY-ah environment variable-la vekanum, code-la hard-code panna kudaadhu"
    }
  },
  {
    id: 7,
    title: "How do you implement background tasks in FastAPI?",
    category: "Background Tasks",
    content: {
      question: "How do you implement background tasks in FastAPI?",
      answer: "pythonfrom fastapi import BackgroundTasks\n\ndef send_email(email: str, message: str):\n    # Simulate email sending\n    print(f\"Sending email to {email}: {message}\")\n    time.sleep(5)  # Simulate delay\n\n@app.post(\"/send-notification/\")\ndef send_notification(\n    email: str, \n    background_tasks: BackgroundTasks\n):\n    background_tasks.add_task(send_email, email, \"Welcome!\")\n    return {\"message\": \"Notification will be sent\"}",
      code: "from fastapi import BackgroundTasks\n\ndef send_email(email: str, message: str):\n    # Simulate email sending\n    print(f\"Sending email to {email}: {message}\")\n    time.sleep(5)  # Simulate delay\n\n@app.post(\"/send-notification/\")\ndef send_notification(\n    email: str, \n    background_tasks: BackgroundTasks\n):\n    background_tasks.add_task(send_email, email, \"Welcome!\")\n    return {\"message\": \"Notification will be sent\"}",
      explanation: "Background tasks - idhu long-running operations-ah background-la run panna use aagiradhu. User wait panna venaam.\nUse Cases:\n\nEmail anuppadhu\nFile processing\nDatabase backup\nReport generation\n\nHow it works:\nBackgroundTasks inject pannunga function-la. add_task() method use panni function-ah add pannunga. Response immediate-aa return aagum, background-la task run aagidum.\nImportant: Response kuduthathukku aprm thaan background task execute aagidum. Oru nalla alternative - Celery use pannu heavy tasks-ku, Redis queue-oda."
    }
  },
  {
    id: 8,
    title: "What are dependency injection and middleware in FastAPI?",
    category: "Middleware & Dependencies",
    content: {
      question: "What are dependency injection and middleware in FastAPI?",
      answer: "python# Dependency Injection\nfrom fastapi import Depends\n\ndef common_parameters(q: str = None, skip: int = 0, limit: int = 100):\n    return {\"q\": q, \"skip\": skip, \"limit\": limit}\n\n@app.get(\"/items/\")\ndef read_items(commons: dict = Depends(common_parameters)):\n    return commons\n\n# Middleware\nfrom fastapi.middleware.cors import CORSMiddleware\n\napp.add_middleware(\n    CORSMiddleware,\n    allow_origins=[\"*\"],\n    allow_credentials=True,\n    allow_methods=[\"*\"],\n    allow_headers=[\"*\"],\n)\n\n# Custom Middleware\n@app.middleware(\"http\")\nasync def add_process_time_header(request: Request, call_next):\n    start_time = time.time()\n    response = await call_next(request)\n    process_time = time.time() - start_time\n    response.headers[\"X-Process-Time\"] = str(process_time)\n    return response",
      code: "# Dependency Injection\nfrom fastapi import Depends\n\ndef common_parameters(q: str = None, skip: int = 0, limit: int = 100):\n    return {\"q\": q, \"skip\": skip, \"limit\": limit}\n\n@app.get(\"/items/\")\ndef read_items(commons: dict = Depends(common_parameters)):\n    return commons\n\n# Middleware\nfrom fastapi.middleware.cors import CORSMiddleware\n\napp.add_middleware(\n    CORSMiddleware,\n    allow_origins=[\"*\"],\n    allow_credentials=True,\n    allow_methods=[\"*\"],\n    allow_headers=[\"*\"],\n)\n\n# Custom Middleware\n@app.middleware(\"http\")\nasync def add_process_time_header(request: Request, call_next):\n    start_time = time.time()\n    response = await call_next(request)\n    process_time = time.time() - start_time\n    response.headers[\"X-Process-Time\"] = str(process_time)\n    return response",
      explanation: "Dependency Injection:\nCode reuse panna romba useful. Common logic (database session, authentication) ellam separate function-aa ezhudhi Depends() use panni inject pannunga. DRY principle (Don't Repeat Yourself) follow pannalam.\nMiddleware:\nMiddleware - ellaa requests-kum common-aa run aagura code. Request varumbodhu & response pogudhukku munadi execute aagidum.\nCommon Uses:\n\nCORS (Cross-Origin): React mari frontend-la irundhu API call pannudhukku permission kudukuradhu\nAuthentication check\nLogging\nRequest timing\nRate limiting\n\nCustom Middleware: @app.middleware(\"http\") decorator use pannu. call_next() function next middleware/endpoint-ku request pass pannum. Request process time, logging ellam inga add pannalam.\n\nScenario-Based Questions"
    }
  },
  {
    id: 9,
    title: "How would you handle file uploads in FastAPI?",
    category: "File Operations",
    content: {
      question: "How would you handle file uploads in FastAPI?",
      answer: "pythonfrom fastapi import File, UploadFile\n\n@app.post(\"/uploadfile/\")\nasync def create_upload_file(file: UploadFile = File(...)):\n    contents = await file.read()\n    \n    # Save file\n    with open(f\"uploads/{file.filename}\", \"wb\") as f:\n        f.write(contents)\n    \n    return {\n        \"filename\": file.filename,\n        \"content_type\": file.content_type,\n        \"size\": len(contents)\n    }\n\n# Multiple files\n@app.post(\"/uploadfiles/\")\nasync def create_upload_files(files: list[UploadFile] = File(...)):\n    return [{\"filename\": file.filename} for file in files]",
      code: "from fastapi import File, UploadFile\n\n@app.post(\"/uploadfile/\")\nasync def create_upload_file(file: UploadFile = File(...)):\n    contents = await file.read()\n    \n    # Save file\n    with open(f\"uploads/{file.filename}\", \"wb\") as f:\n        f.write(contents)\n    \n    return {\n        \"filename\": file.filename,\n        \"content_type\": file.content_type,\n        \"size\": len(contents)\n    }\n\n# Multiple files\n@app.post(\"/uploadfiles/\")\nasync def create_upload_files(files: list[UploadFile] = File(...)):\n    return [{\"filename\": file.filename} for file in files]",
      explanation: "File upload panna UploadFile type use pannunga. File(...) - mandatory file upload nu indicate pannum.\nKey points:\n\nasync/await use pannunga file operations-ku\nfile.read() - file content-ah read pannum\nfile.filename - original file name\nfile.content_type - file type (image/jpeg, application/pdf, etc.)\n\nMultiple files: List use pannunga - list[UploadFile]\nProduction tips:\n\nFile size limit set pannunga\nAllowed file types validate pannunga\nUnique filename generate pannunga (UUID use pannu)\nCloud storage use pannunga (AWS S3, Google Cloud Storage)\nVirus scan pannunga uploaded files-ah"
    }
  },
  {
    id: 10,
    title: "How do you test FastAPI applications?",
    category: "Testing",
    content: {
      question: "How do you test FastAPI applications?",
      answer: "pythonfrom fastapi.testclient import TestClient\nimport pytest\n\nclient = TestClient(app)\n\ndef test_read_main():\n    response = client.get(\"/\")\n    assert response.status_code == 200\n    assert response.json() == {\"message\": \"Hello World\"}\n\ndef test_create_user():\n    response = client.post(\n        \"/users/\",\n        json={\"name\": \"Test User\", \"email\": \"test@example.com\"}\n    )\n    assert response.status_code == 200\n    assert response.json()[\"name\"] == \"Test User\"\n\n# Test with database\n@pytest.fixture\ndef test_db():\n    # Setup test database\n    Base.metadata.create_all(bind=engine)\n    yield\n    # Teardown\n    Base.metadata.drop_all(bind=engine)\n\ndef test_create_user_db(test_db):\n    response = client.post(\"/users/\", json={\"name\": \"Test\"})\n    assert response.status_code == 200",
      code: "from fastapi.testclient import TestClient\nimport pytest\n\nclient = TestClient(app)\n\ndef test_read_main():\n    response = client.get(\"/\")\n    assert response.status_code == 200\n    assert response.json() == {\"message\": \"Hello World\"}\n\ndef test_create_user():\n    response = client.post(\n        \"/users/\",\n        json={\"name\": \"Test User\", \"email\": \"test@example.com\"}\n    )\n    assert response.status_code == 200\n    assert response.json()[\"name\"] == \"Test User\"\n\n# Test with database\n@pytest.fixture\ndef test_db():\n    # Setup test database\n    Base.metadata.create_all(bind=engine)\n    yield\n    # Teardown\n    Base.metadata.drop_all(bind=engine)\n\ndef test_create_user_db(test_db):\n    response = client.post(\"/users/\", json={\"name\": \"Test\"})\n    assert response.status_code == 200",
      explanation: "Testing romba important. TestClient use panni API test pannalam, actual server run panna venaam.\nTesting Types:\n\nUnit Tests: Individual functions test panradhu\nIntegration Tests: Database-oda serndhu test panradhu\nAPI Tests: Endpoints test panradhu\n\nPytest use pannunga:\n\nassert statements use panni results verify pannunga\n@pytest.fixture - setup & teardown operations-ku\nTest database separate-aa create pannunga, production DB touch panna kudaadhu\n\nBest Practices:\n\nEllaa endpoints-kum test ezhudhunga\nSuccess & failure cases rendu test pannunga\nStatus codes check pannunga\nResponse data validate pannunga\nAuthentication test pannunga\nEdge cases test pannunga\n\nComplete FastAPI Mock Interview - 120+ Questions & Answers\nPrevious 10 Questions Covered Above\n\nSection 2: Advanced FastAPI Concepts (Questions 11-30)"
    }
  },
  {
    id: 11,
    title: "What is CORS and how do you configure it in FastAPI?",
    category: "CORS & Configuration",
    content: {
      question: "What is CORS and how do you configure it in FastAPI?",
      answer: "pythonfrom fastapi.middleware.cors import CORSMiddleware\n\napp = FastAPI()\n\napp.add_middleware(\n    CORSMiddleware,\n    allow_origins=[\"http://localhost:3000\", \"https://myapp.com\"],\n    allow_credentials=True,\n    allow_methods=[\"GET\", \"POST\", \"PUT\", \"DELETE\"],\n    allow_headers=[\"*\"],\n    expose_headers=[\"X-Custom-Header\"],\n    max_age=3600,\n)",
      code: "from fastapi.middleware.cors import CORSMiddleware\n\napp = FastAPI()\n\napp.add_middleware(\n    CORSMiddleware,\n    allow_origins=[\"http://localhost:3000\", \"https://myapp.com\"],\n    allow_credentials=True,\n    allow_methods=[\"GET\", \"POST\", \"PUT\", \"DELETE\"],\n    allow_headers=[\"*\"],\n    expose_headers=[\"X-Custom-Header\"],\n    max_age=3600,\n)",
      explanation: "CORS (Cross-Origin Resource Sharing) - idhu security feature. Browser different domain-la irundhu API call panna prevent pannum by default. Example: frontend localhost:3000 la run aagudhu, backend localhost:8000 la run aagudhu - indha rendu different origins.\nConfiguration options:\n\nallow_origins: Which domains API access pannalam (wildcard \"*\" use panna kudaadhu production-la)\nallow_credentials: Cookies anuppalam-nu permission\nallow_methods: Which HTTP methods allow pannuradhu\nallow_headers: Which headers accept pannuradhu\nexpose_headers: Which custom headers frontend pakkanum\nmax_age: Preflight request cache panna duration (seconds)\n\nSecurity tip: Production-la specific domains mattum allow pannunga, [\"*\"] use panna kudaadhu."
    }
  },
  {
    id: 12,
    title: "Explain Request Validation with Field validators in Pydantic.",
    category: "Pydantic & Validation",
    content: {
      question: "Explain Request Validation with Field validators in Pydantic.",
      answer: "pythonfrom pydantic import BaseModel, Field, validator, EmailStr\nfrom typing import Optional\n\nclass User(BaseModel):\n    username: str = Field(..., min_length=3, max_length=50)\n    email: EmailStr\n    age: int = Field(..., ge=18, le=120)\n    password: str = Field(..., min_length=8)\n    phone: Optional[str] = Field(None, regex=r'^\\+?1?\\d{9,15}$')\n    \n    @validator('username')\n    def username_alphanumeric(cls, v):\n        assert v.isalnum(), 'must be alphanumeric'\n        return v\n    \n    @validator('password')\n    def password_strength(cls, v):\n        if not any(char.isdigit() for char in v):\n            raise ValueError('must contain at least one digit')\n        if not any(char.isupper() for char in v):\n            raise ValueError('must contain at least one uppercase letter')\n        return v\n\n    class Config:\n        schema_extra = {\n            \"example\": {\n                \"username\": \"john123\",\n                \"email\": \"john@example.com\",\n                \"age\": 25,\n                \"password\": \"SecurePass123\",\n                \"phone\": \"+919876543210\"\n            }\n        }",
      code: "from pydantic import BaseModel, Field, validator, EmailStr\nfrom typing import Optional\n\nclass User(BaseModel):\n    username: str = Field(..., min_length=3, max_length=50)\n    email: EmailStr\n    age: int = Field(..., ge=18, le=120)\n    password: str = Field(..., min_length=8)\n    phone: Optional[str] = Field(None, regex=r'^\\+?1?\\d{9,15}$')\n    \n    @validator('username')\n    def username_alphanumeric(cls, v):\n        assert v.isalnum(), 'must be alphanumeric'\n        return v\n    \n    @validator('password')\n    def password_strength(cls, v):\n        if not any(char.isdigit() for char in v):\n            raise ValueError('must contain at least one digit')\n        if not any(char.isupper() for char in v):\n            raise ValueError('must contain at least one uppercase letter')\n        return v\n\n    class Config:\n        schema_extra = {\n            \"example\": {\n                \"username\": \"john123\",\n                \"email\": \"john@example.com\",\n                \"age\": 25,\n                \"password\": \"SecurePass123\",\n                \"phone\": \"+919876543210\"\n            }\n        }",
      explanation: "Pydantic-la romba powerful validation options irukku:\nField Validators:\n\nmin_length, max_length: String length check\nge (greater than or equal), le (less than or equal): Number range\nregex: Pattern matching (phone number, postal code)\nEmailStr: Built-in email validation (email-validator library install pannanum)\n\nCustom Validators:\n@validator decorator use panni custom logic ezhudhunga. Username alphanumeric-aa irukka check panradhu, password-la number & uppercase letter irukka check panradhu ellam custom validators.\nImportant points:\n\nValidation automatic-aa run aagidum\nError message clear-aa irukum\nFrontend-ku validation rules theriyum (OpenAPI schema-la irukum)\nOptional use panna field mandatory illa\n\nConfig class: Example data kuduthaa, Swagger UI-la users-ku helpful-aa irukum."
    }
  },
  {
    id: 13,
    title: "How do you handle API versioning in FastAPI?",
    category: "API Design",
    content: {
      question: "How do you handle API versioning in FastAPI?",
      answer: "pythonfrom fastapi import APIRouter\n\n# Method 1: URL Path Versioning\napp = FastAPI()\n\nv1_router = APIRouter(prefix=\"/api/v1\")\nv2_router = APIRouter(prefix=\"/api/v2\")\n\n@v1_router.get(\"/users\")\ndef get_users_v1():\n    return {\"version\": \"1.0\", \"users\": []}\n\n@v2_router.get(\"/users\")\ndef get_users_v2():\n    return {\"version\": \"2.0\", \"users\": [], \"total\": 0}\n\napp.include_router(v1_router)\napp.include_router(v2_router)\n\n# Method 2: Header Versioning\nfrom fastapi import Header\n\n@app.get(\"/users\")\ndef get_users(api_version: str = Header(default=\"v1\", alias=\"X-API-Version\")):\n    if api_version == \"v2\":\n        return {\"version\": \"2.0\", \"users\": [], \"total\": 0}\n    return {\"version\": \"1.0\", \"users\": []}\n\n# Method 3: Query Parameter Versioning\n@app.get(\"/users\")\ndef get_users(version: str = \"v1\"):\n    if version == \"v2\":\n        return {\"version\": \"2.0\", \"users\": [], \"total\": 0}\n    return {\"version\": \"1.0\", \"users\": []}",
      code: "from fastapi import APIRouter\n\n# Method 1: URL Path Versioning\napp = FastAPI()\n\nv1_router = APIRouter(prefix=\"/api/v1\")\nv2_router = APIRouter(prefix=\"/api/v2\")\n\n@v1_router.get(\"/users\")\ndef get_users_v1():\n    return {\"version\": \"1.0\", \"users\": []}\n\n@v2_router.get(\"/users\")\ndef get_users_v2():\n    return {\"version\": \"2.0\", \"users\": [], \"total\": 0}\n\napp.include_router(v1_router)\napp.include_router(v2_router)\n\n# Method 2: Header Versioning\nfrom fastapi import Header\n\n@app.get(\"/users\")\ndef get_users(api_version: str = Header(default=\"v1\", alias=\"X-API-Version\")):\n    if api_version == \"v2\":\n        return {\"version\": \"2.0\", \"users\": [], \"total\": 0}\n    return {\"version\": \"1.0\", \"users\": []}\n\n# Method 3: Query Parameter Versioning\n@app.get(\"/users\")\ndef get_users(version: str = \"v1\"):\n    if version == \"v2\":\n        return {\"version\": \"2.0\", \"users\": [], \"total\": 0}\n    return {\"version\": \"1.0\", \"users\": []}",
      explanation: "API versioning romba important. Old clients-ku support kudukanum, new features add pannanum. Breaking changes varumbodhu version change pannanum.\n3 Methods:\n1. URL Path Versioning (Most Common):\n\nURL-layae version irukum: /api/v1/users, /api/v2/users\nUsers-ku clear-aa theriyum which version use panranga\nAPIRouter use panni different routers create pannunga\nEasy to maintain & document\n\n2. Header Versioning:\n\nHTTP header-la version anuppuradhu: X-API-Version: v2\nURL clean-aa irukum\nBut users-ku slightly complex\n\n3. Query Parameter:\n\nQuery param-aa version: /users?version=v2\nSimple but URL messy-aa theriyum\n\nBest Practices:\n\nURL path versioning use pannunga (industry standard)\nMajor changes mattum version change pannunga (v1, v2)\nDeprecation notice kuduthuttu old version remove pannunga\nOld version-ku support atleast 6 months kudukanum\nBreaking changes documentation-la clear-aa mention pannunga"
    }
  },
  {
    id: 14,
    title: "Explain WebSockets implementation in FastAPI.",
    category: "WebSockets & Real-time",
    content: {
      question: "Explain WebSockets implementation in FastAPI.",
      answer: "pythonfrom fastapi import WebSocket, WebSocketDisconnect\nfrom typing import List\n\nclass ConnectionManager:\n    def __init__(self):\n        self.active_connections: List[WebSocket] = []\n    \n    async def connect(self, websocket: WebSocket):\n        await websocket.accept()\n        self.active_connections.append(websocket)\n    \n    def disconnect(self, websocket: WebSocket):\n        self.active_connections.remove(websocket)\n    \n    async def send_personal_message(self, message: str, websocket: WebSocket):\n        await websocket.send_text(message)\n    \n    async def broadcast(self, message: str):\n        for connection in self.active_connections:\n            await connection.send_text(message)\n\nmanager = ConnectionManager()\n\n@app.websocket(\"/ws/{client_id}\")\nasync def websocket_endpoint(websocket: WebSocket, client_id: int):\n    await manager.connect(websocket)\n    try:\n        while True:\n            data = await websocket.receive_text()\n            await manager.send_personal_message(f\"You wrote: {data}\", websocket)\n            await manager.broadcast(f\"Client #{client_id} says: {data}\")\n    except WebSocketDisconnect:\n        manager.disconnect(websocket)\n        await manager.broadcast(f\"Client #{client_id} left the chat\")",
      code: "from fastapi import WebSocket, WebSocketDisconnect\nfrom typing import List\n\nclass ConnectionManager:\n    def __init__(self):\n        self.active_connections: List[WebSocket] = []\n    \n    async def connect(self, websocket: WebSocket):\n        await websocket.accept()\n        self.active_connections.append(websocket)\n    \n    def disconnect(self, websocket: WebSocket):\n        self.active_connections.remove(websocket)\n    \n    async def send_personal_message(self, message: str, websocket: WebSocket):\n        await websocket.send_text(message)\n    \n    async def broadcast(self, message: str):\n        for connection in self.active_connections:\n            await connection.send_text(message)\n\nmanager = ConnectionManager()\n\n@app.websocket(\"/ws/{client_id}\")\nasync def websocket_endpoint(websocket: WebSocket, client_id: int):\n    await manager.connect(websocket)\n    try:\n        while True:\n            data = await websocket.receive_text()\n            await manager.send_personal_message(f\"You wrote: {data}\", websocket)\n            await manager.broadcast(f\"Client #{client_id} says: {data}\")\n    except WebSocketDisconnect:\n        manager.disconnect(websocket)\n        await manager.broadcast(f\"Client #{client_id} left the chat\")",
      explanation: "WebSocket - idhu real-time two-way communication. Normal HTTP-la request-response pattern, but WebSocket-la continuous connection irukum.\nUse Cases:\n\nChat applications\nLive notifications\nReal-time dashboards\nLive sports scores\nStock price updates\nMultiplayer games\n\nHow it works:\n\nConnection: Client connection request anuppum, server accept pannum\nBidirectional: Client/Server rendu perumae message anupalam\nPersistent: Connection open-aa irundhuttu irukum (close pannumbodhu mattum close aagidum)\n\nConnectionManager Class:\n\nactive_connections: Connected users list\nconnect(): New user join aagum\ndisconnect(): User leave aagum\nsend_personal_message(): Specific user-ku message\nbroadcast(): Ellaa users-kukkum message\n\nImportant:\n\nasync/await mandatory for WebSocket\nWebSocketDisconnect exception handle pannanum\nProduction-la Redis use panni multiple servers-ku scale pannalam"
    }
  },
  {
    id: 15,
    title: "How do you implement Rate Limiting in FastAPI?",
    category: "Rate Limiting",
    content: {
      question: "How do you implement Rate Limiting in FastAPI?",
      answer: "pythonfrom fastapi import Request, HTTPException\nfrom slowapi import Limiter, _rate_limit_exceeded_handler\nfrom slowapi.util import get_remote_address\nfrom slowapi.errors import RateLimitExceeded\n\nlimiter = Limiter(key_func=get_remote_address)\napp = FastAPI()\napp.state.limiter = limiter\napp.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)\n\n# Basic rate limiting\n@app.get(\"/limited\")\n@limiter.limit(\"5/minute\")\nasync def limited_endpoint(request: Request):\n    return {\"message\": \"This is rate limited\"}\n\n# Different limits for different endpoints\n@app.post(\"/api/login\")\n@limiter.limit(\"3/minute\")\nasync def login(request: Request):\n    return {\"message\": \"Login attempt\"}\n\n@app.get(\"/api/data\")\n@limiter.limit(\"100/hour\")\nasync def get_data(request: Request):\n    return {\"data\": []}\n\n# Custom rate limit with Redis\nfrom redis import Redis\nredis_client = Redis(host='localhost', port=6379, db=0)\n\nasync def rate_limit_check(request: Request):\n    ip = request.client.host\n    key = f\"rate_limit:{ip}\"\n    \n    count = redis_client.get(key)\n    if count and int(count) >= 100:\n        raise HTTPException(status_code=429, detail=\"Too many requests\")\n    \n    redis_client.incr(key)\n    redis_client.expire(key, 3600)  # 1 hour",
      code: "from fastapi import Request, HTTPException\nfrom slowapi import Limiter, _rate_limit_exceeded_handler\nfrom slowapi.util import get_remote_address\nfrom slowapi.errors import RateLimitExceeded\n\nlimiter = Limiter(key_func=get_remote_address)\napp = FastAPI()\napp.state.limiter = limiter\napp.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)\n\n# Basic rate limiting\n@app.get(\"/limited\")\n@limiter.limit(\"5/minute\")\nasync def limited_endpoint(request: Request):\n    return {\"message\": \"This is rate limited\"}\n\n# Different limits for different endpoints\n@app.post(\"/api/login\")\n@limiter.limit(\"3/minute\")\nasync def login(request: Request):\n    return {\"message\": \"Login attempt\"}\n\n@app.get(\"/api/data\")\n@limiter.limit(\"100/hour\")\nasync def get_data(request: Request):\n    return {\"data\": []}\n\n# Custom rate limit with Redis\nfrom redis import Redis\nredis_client = Redis(host='localhost', port=6379, db=0)\n\nasync def rate_limit_check(request: Request):\n    ip = request.client.host\n    key = f\"rate_limit:{ip}\"\n    \n    count = redis_client.get(key)\n    if count and int(count) >= 100:\n        raise HTTPException(status_code=429, detail=\"Too many requests\")\n    \n    redis_client.incr(key)\n    redis_client.expire(key, 3600)  # 1 hour",
      explanation: "Rate limiting - oru user romba requests anuppuradha prevent panradhu. DDoS attacks, abuse prevent panna useful.\nWhy need?:\n\nServer resources protect panradhu\nAPI abuse prevent panradhu\nFair usage ensure panradhu\nCost control (cloud services charge pannum)\n\nImplementation methods:\n1. SlowAPI (Simple):\n\n@limiter.limit(\"5/minute\") - 5 requests per minute allow\nIP address-based limiting\nIn-memory storage (single server-ku mattum)\n\n2. Redis (Production):\n\nDistributed rate limiting (multiple servers)\nPersistent storage\nMore control & flexibility\nUser-based, IP-based, API key-based ellam pannalam\n\nRate limit formats:\n\n\"5/minute\" - 5 per minute\n\"100/hour\" - 100 per hour\n\"1000/day\" - 1000 per day\n\nBest Practices:\n\nPublic endpoints-ku strict limits\nAuthenticated users-ku relaxed limits\nDifferent endpoints-ku different limits\nRate limit info headers-la send pannunga (X-RateLimit-Limit, X-RateLimit-Remaining)\n429 status code return pannunga (Too Many Requests)"
    }
  },
  {
    id: 16,
    title: "Explain Request Lifecycle and Event Handlers in FastAPI.",
    category: "Advanced Features",
    content: {
      question: "Explain Request Lifecycle and Event Handlers in FastAPI.",
      answer: "pythonfrom fastapi import FastAPI, Request\nimport time\n\napp = FastAPI()\n\n# Startup event\n@app.on_event(\"startup\")\nasync def startup_event():\n    print(\"Application starting...\")\n    # Initialize database connections\n    # Load ML models\n    # Connect to Redis/Cache\n    # Schedule background tasks\n\n# Shutdown event\n@app.on_event(\"shutdown\")\nasync def shutdown_event():\n    print(\"Application shutting down...\")\n    # Close database connections\n    # Save data\n    # Clean up resources\n\n# Middleware - runs before every request\n@app.middleware(\"http\")\nasync def add_process_time_header(request: Request, call_next):\n    start_time = time.time()\n    print(f\"Request started: {request.url.path}\")\n    \n    response = await call_next(request)\n    \n    process_time = time.time() - start_time\n    response.headers[\"X-Process-Time\"] = str(process_time)\n    print(f\"Request completed in {process_time:.2f}s\")\n    \n    return response\n\n# Lifespan context manager (New method)\nfrom contextlib import asynccontextmanager\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    # Startup\n    print(\"Starting up...\")\n    yield\n    # Shutdown\n    print(\"Shutting down...\")\n\napp = FastAPI(lifespan=lifespan)\n\n\n**",
      code: "from fastapi import FastAPI, Request\nimport time\n\napp = FastAPI()\n\n# Startup event\n@app.on_event(\"startup\")\nasync def startup_event():\n    print(\"Application starting...\")\n    # Initialize database connections\n    # Load ML models\n    # Connect to Redis/Cache\n    # Schedule background tasks\n\n# Shutdown event\n@app.on_event(\"shutdown\")\nasync def shutdown_event():\n    print(\"Application shutting down...\")\n    # Close database connections\n    # Save data\n    # Clean up resources\n\n# Middleware - runs before every request\n@app.middleware(\"http\")\nasync def add_process_time_header(request: Request, call_next):\n    start_time = time.time()\n    print(f\"Request started: {request.url.path}\")\n    \n    response = await call_next(request)\n    \n    process_time = time.time() - start_time\n    response.headers[\"X-Process-Time\"] = str(process_time)\n    print(f\"Request completed in {process_time:.2f}s\")\n    \n    return response\n\n# Lifespan context manager (New method)\nfrom contextlib import asynccontextmanager\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    # Startup\n    print(\"Starting up...\")\n    yield\n    # Shutdown\n    print(\"Shutting down...\")\n\napp = FastAPI(lifespan=lifespan)\n```\n\n**",
      explanation: "**\nRequest lifecycle - oru request varadhukku start pandradhula irundhu response pogudhukku finish panambudhukku vara process.\n\n**Lifecycle stages:**\n\n**1. Startup Event:**\n- Application start aagumbodhu one-time run aagidum\n- Database connection create panradhu\n- ML models load panradhu\n- Cache initialize panradhu\n- Config files load panradhu\n\n**2. Middleware:**\n- Ellaa requests-kukkum run aagidum\n- Request varumbodhu munnadi run aagidum\n- Response pogumbodhu aprm run aagidum\n- Logging, authentication, timing ellam inga add pannalam\n\n**3. Route Handler:**\n- Actual endpoint function\n- Business logic inga irukum\n\n**4. Shutdown Event:**\n- Application stop aagumbodhu run aagidum\n- Connections close panradhu\n- Cleanup operations\n- Data save panradhu\n\n**Request Flow:**\n```\nStartup Event (once)\n    \u2193\nMiddleware (before)\n    \u2193\nRoute Handler\n    \u2193\nMiddleware (after)\n    \u2193\nResponse\n    \u2193\nShutdown Event (once)\nNew method - Lifespan:\nContext manager use panni startup & shutdown rendu handle pannalam. Clean-aa irukum, recommended approach idhu."
    }
  },
  {
    id: 17,
    title: "How do you handle large file downloads/streaming in FastAPI?",
    category: "File Operations",
    content: {
      question: "How do you handle large file downloads/streaming in FastAPI?",
      answer: "pythonfrom fastapi import FastAPI\nfrom fastapi.responses import StreamingResponse, FileResponse\nimport io\nimport csv\n\n# Method 1: File Response (for existing files)\n@app.get(\"/download/file\")\nasync def download_file():\n    file_path = \"large_file.pdf\"\n    return FileResponse(\n        path=file_path,\n        filename=\"download.pdf\",\n        media_type=\"application/pdf\"\n    )\n\n# Method 2: Streaming Response (for generated content)\n@app.get(\"/download/csv\")\nasync def download_csv():\n    def generate_csv():\n        output = io.StringIO()\n        writer = csv.writer(output)\n        \n        # Write header\n        writer.writerow(['ID', 'Name', 'Email'])\n        yield output.getvalue()\n        output.seek(0)\n        output.truncate(0)\n        \n        # Write rows in chunks\n        for i in range(10000):\n            writer.writerow([i, f'User{i}', f'user{i}@example.com'])\n            if i % 100 == 0:  # Send every 100 rows\n                yield output.getvalue()\n                output.seek(0)\n                output.truncate(0)\n    \n    return StreamingResponse(\n        generate_csv(),\n        media_type=\"text/csv\",\n        headers={\"Content-Disposition\": \"attachment; filename=data.csv\"}\n    )\n\n# Method 3: Chunked file reading\n@app.get(\"/download/large\")\nasync def download_large_file():\n    file_path = \"very_large_file.zip\"\n    \n    def iterfile():\n        with open(file_path, mode=\"rb\") as file_like:\n            chunk_size = 1024 * 1024  # 1MB chunks\n            while chunk := file_like.read(chunk_size):\n                yield chunk\n    \n    return StreamingResponse(\n        iterfile(),\n        media_type=\"application/zip\",\n        headers={\"Content-Disposition\": \"attachment; filename=download.zip\"}\n    )\n\n# Method 4: S3 signed URL (for cloud storage)\nimport boto3\nfrom datetime import timedelta\n\n@app.get(\"/download/s3/{file_key}\")\nasync def download_from_s3(file_key: str):\n    s3_client = boto3.client('s3')\n    \n    # Generate pre-signed URL\n    url = s3_client.generate_presigned_url(\n        'get_object',\n        Params={'Bucket': 'my-bucket', 'Key': file_key},\n        ExpiresIn=3600  # 1 hour\n    )\n    \n    return {\"download_url\": url}",
      code: "from fastapi import FastAPI\nfrom fastapi.responses import StreamingResponse, FileResponse\nimport io\nimport csv\n\n# Method 1: File Response (for existing files)\n@app.get(\"/download/file\")\nasync def download_file():\n    file_path = \"large_file.pdf\"\n    return FileResponse(\n        path=file_path,\n        filename=\"download.pdf\",\n        media_type=\"application/pdf\"\n    )\n\n# Method 2: Streaming Response (for generated content)\n@app.get(\"/download/csv\")\nasync def download_csv():\n    def generate_csv():\n        output = io.StringIO()\n        writer = csv.writer(output)\n        \n        # Write header\n        writer.writerow(['ID', 'Name', 'Email'])\n        yield output.getvalue()\n        output.seek(0)\n        output.truncate(0)\n        \n        # Write rows in chunks\n        for i in range(10000):\n            writer.writerow([i, f'User{i}', f'user{i}@example.com'])\n            if i % 100 == 0:  # Send every 100 rows\n                yield output.getvalue()\n                output.seek(0)\n                output.truncate(0)\n    \n    return StreamingResponse(\n        generate_csv(),\n        media_type=\"text/csv\",\n        headers={\"Content-Disposition\": \"attachment; filename=data.csv\"}\n    )\n\n# Method 3: Chunked file reading\n@app.get(\"/download/large\")\nasync def download_large_file():\n    file_path = \"very_large_file.zip\"\n    \n    def iterfile():\n        with open(file_path, mode=\"rb\") as file_like:\n            chunk_size = 1024 * 1024  # 1MB chunks\n            while chunk := file_like.read(chunk_size):\n                yield chunk\n    \n    return StreamingResponse(\n        iterfile(),\n        media_type=\"application/zip\",\n        headers={\"Content-Disposition\": \"attachment; filename=download.zip\"}\n    )\n\n# Method 4: S3 signed URL (for cloud storage)\nimport boto3\nfrom datetime import timedelta\n\n@app.get(\"/download/s3/{file_key}\")\nasync def download_from_s3(file_key: str):\n    s3_client = boto3.client('s3')\n    \n    # Generate pre-signed URL\n    url = s3_client.generate_presigned_url(\n        'get_object',\n        Params={'Bucket': 'my-bucket', 'Key': file_key},\n        ExpiresIn=3600  # 1 hour\n    )\n    \n    return {\"download_url\": url}",
      explanation: "Large files download panna memory efficient-aa handle pannanum, illana server crash aagidum.\nMethods:\n1. FileResponse:\n\nExisting files download panna use pannunga\nAutomatic-aa chunked-aa send pannum\nSimple & efficient\nmedia_type specify pannunga (PDF, Excel, ZIP)\n\n2. StreamingResponse:\n\nContent generate pannumbodhu send pannum (on-the-fly)\nMemory-la full file load panna venaam\nGenerator function use pannunga (yield)\nLarge CSV, reports generate panna perfect\n\n3. Chunked Reading:\n\nVery large files-ku\n1MB chunks-aa read panni send pannum\nMemory usage constant-aa irukum\nFile size evlo perusa irundhaalum handle pannum\n\n4. S3 Signed URL (Best for production):\n\nCloud storage-la file irukka\nDirect link generate pannunga\nServer load illa\nSecure & scalable\nExpiry time set pannalam\n\nBest Practices:\n\nContent-Disposition header use pannunga (browser download pannum)\nAppropriate media_type specify pannunga\nLarge files-ku streaming use pannunga\nProduction-la cloud storage use pannunga (S3, GCS)\nDownload progress show panna frontend-la handle pannunga"
    }
  },
  {
    id: 18,
    title: "How do you implement custom exception handlers?",
    category: "Advanced Features",
    content: {
      question: "How do you implement custom exception handlers?",
      answer: "pythonfrom fastapi import FastAPI, Request, HTTPException\nfrom fastapi.responses import JSONResponse\nfrom fastapi.exceptions import RequestValidationError\nfrom pydantic import ValidationError\n\napp = FastAPI()\n\n# Custom Exception Class\nclass CustomException(Exception):\n    def __init__(self, name: str, detail: str):\n        self.name = name\n        self.detail = detail\n\n# Custom Exception Handler\n@app.exception_handler(CustomException)\nasync def custom_exception_handler(request: Request, exc: CustomException):\n    return JSONResponse(\n        status_code=418,\n        content={\n            \"error\": exc.name,\n            \"detail\": exc.detail,\n            \"path\": str(request.url)\n        }\n    )\n\n# Validation Error Handler\n@app.exception_handler(RequestValidationError)\nasync def validation_exception_handler(request: Request, exc: RequestValidationError):\n    errors = []\n    for error in exc.errors():\n        errors.append({\n            \"field\": \" -> \".join(str(x) for x in error[\"loc\"]),\n            \"message\": error[\"msg\"],\n            \"type\": error[\"type\"]\n        })\n    \n    return JSONResponse(\n        status_code=422,\n        content={\n            \"error\": \"Validation Error\",\n            \"details\": errors\n        }\n    )\n\n# HTTP Exception Handler (Override default)\n@app.exception_handler(HTTPException)\nasync def http_exception_handler(request: Request, exc: HTTPException):\n    return JSONResponse(\n        status_code=exc.status_code,\n        content={\n            \"error\": \"HTTP Exception\",\n            \"status_code\": exc.status_code,\n            \"detail\": exc.detail,\n            \"timestamp\": datetime.now().isoformat()\n        }\n    )\n\n# Global Exception Handler\n@app.exception_handler(Exception)\nasync def global_exception_handler(request: Request, exc: Exception):\n    # Log the error\n    print(f\"Unhandled exception: {exc}\")\n    \n    return JSONResponse(\n        status_code=500,\n        content={\n            \"error\": \"Internal Server Error\",\n            \"message\": \"Something went wrong\",\n            \"request_id\": \"generated-uuid\"\n        }\n    )\n\n# Using exceptions in routes\n@app.get(\"/users/{user_id}\")\nasync def get_user(user_id: int):\n    if user_id == 0:\n        raise CustomException(\n            name=\"InvalidUserID\",\n            detail=\"User ID cannot be zero\"\n        )\n    \n    if user_id < 0:\n        raise HTTPException(\n            status_code=400,\n            detail=\"User ID must be positive\"\n        )\n    \n    return {\"user_id\": user_id}",
      code: "from fastapi import FastAPI, Request, HTTPException\nfrom fastapi.responses import JSONResponse\nfrom fastapi.exceptions import RequestValidationError\nfrom pydantic import ValidationError\n\napp = FastAPI()\n\n# Custom Exception Class\nclass CustomException(Exception):\n    def __init__(self, name: str, detail: str):\n        self.name = name\n        self.detail = detail\n\n# Custom Exception Handler\n@app.exception_handler(CustomException)\nasync def custom_exception_handler(request: Request, exc: CustomException):\n    return JSONResponse(\n        status_code=418,\n        content={\n            \"error\": exc.name,\n            \"detail\": exc.detail,\n            \"path\": str(request.url)\n        }\n    )\n\n# Validation Error Handler\n@app.exception_handler(RequestValidationError)\nasync def validation_exception_handler(request: Request, exc: RequestValidationError):\n    errors = []\n    for error in exc.errors():\n        errors.append({\n            \"field\": \" -> \".join(str(x) for x in error[\"loc\"]),\n            \"message\": error[\"msg\"],\n            \"type\": error[\"type\"]\n        })\n    \n    return JSONResponse(\n        status_code=422,\n        content={\n            \"error\": \"Validation Error\",\n            \"details\": errors\n        }\n    )\n\n# HTTP Exception Handler (Override default)\n@app.exception_handler(HTTPException)\nasync def http_exception_handler(request: Request, exc: HTTPException):\n    return JSONResponse(\n        status_code=exc.status_code,\n        content={\n            \"error\": \"HTTP Exception\",\n            \"status_code\": exc.status_code,\n            \"detail\": exc.detail,\n            \"timestamp\": datetime.now().isoformat()\n        }\n    )\n\n# Global Exception Handler\n@app.exception_handler(Exception)\nasync def global_exception_handler(request: Request, exc: Exception):\n    # Log the error\n    print(f\"Unhandled exception: {exc}\")\n    \n    return JSONResponse(\n        status_code=500,\n        content={\n            \"error\": \"Internal Server Error\",\n            \"message\": \"Something went wrong\",\n            \"request_id\": \"generated-uuid\"\n        }\n    )\n\n# Using exceptions in routes\n@app.get(\"/users/{user_id}\")\nasync def get_user(user_id: int):\n    if user_id == 0:\n        raise CustomException(\n            name=\"InvalidUserID\",\n            detail=\"User ID cannot be zero\"\n        )\n    \n    if user_id < 0:\n        raise HTTPException(\n            status_code=400,\n            detail=\"User ID must be positive\"\n        )\n    \n    return {\"user_id\": user_id}",
      explanation: "Exception handlers - errors-ah proper-aa handle panni user-friendly response kudukradhu.\nTypes of Exception Handlers:\n1. Custom Exception:\n\nYour own exception class create pannunga\nSpecific business logic errors-ku\nCustom error format kudukalam\nStatus code, error message control pannalam\n\n2. Validation Error Handler:\n\nPydantic validation fail aanaa run aagidum\nField-wise errors nicely format pannunga\nUser-ku clear-aa theriyum enna error\n\n3. HTTP Exception Handler:\n\nBuilt-in HTTP exceptions override pannunga\n404, 403, 401 ellam inga handle pannunga\nConsistent error format across all endpoints\n\n4. Global Exception Handler:\n\nUnhandled exceptions ellam inga varum\nLast safety net\nLog errors for debugging\nUser-ku generic message show pannunga (security-ku)\n\nBest Practices:\n\nSensitive information leak panna kudaadhu (database errors, stack traces)\nConsistent error format maintain pannunga\nRequest ID add pannunga (debugging easy-aa irukum)\nProduction-la stack traces hide pannunga\nTimestamp include pannunga\nProper status codes use pannunga\nError logging implement pannunga (Sentry, CloudWatch)\n\nError Response Structure:\njson{\n    \"error\": \"Error Type\",\n    \"detail\": \"Detailed message\",\n    \"status_code\": 400,\n    \"timestamp\": \"2025-01-06T10:30:00\",\n    \"path\": \"/api/users/123\",\n    \"request_id\": \"uuid-here\"\n}"
    }
  },
  {
    id: 19,
    title: "Explain GraphQL integration with FastAPI using Strawberry.",
    category: "Advanced Features",
    content: {
      question: "Explain GraphQL integration with FastAPI using Strawberry.",
      answer: "pythonimport strawberry\nfrom strawberry.fastapi import GraphQLRouter\nfrom typing import List, Optional\n\n# Define GraphQL types\n@strawberry.type\nclass User:\n    id: int\n    name: str\n    email: str\n    age: int\n\n@strawberry.type\nclass Post:\n    id: int\n    title: str\n    content: str\n    author_id: int\n\n# Queries\n@strawberry.type\nclass Query:\n    @strawberry.field\n    def user(self, id: int) -> Optional[User]:\n        # Fetch from database\n        return User(id=id, name=\"John\", email=\"john@example.com\", age=25)\n    \n    @strawberry.field\n    def users(self) -> List[User]:\n        return [\n            User(id=1, name=\"John\", email=\"john@example.com\", age=25),\n            User(id=2, name=\"Jane\", email=\"jane@example.com\", age=30),\n        ]\n    \n    @strawberry.field\n    def posts(self, author_id: Optional[int] = None) -> List[Post]:\n        posts = [\n            Post(id=1, title=\"First Post\", content=\"Content 1\", author_id=1),\n            Post(id=2, title=\"Second Post\", content=\"Content 2\", author_id=2),\n        ]\n        if author_id:\n            posts = [p for p in posts if p.author_id == author_id]\n        return posts\n\n# Mutations\n@strawberry.type\nclass Mutation:\n    @strawberry.mutation\n    def create_user(self, name: str, email: str, age: int) -> User:\n        # Save to database\n        return User(id=3, name=name, email=email, age=age)\n    \n    @strawberry.mutation\n    def update_user(self, id: int, name: Optional[str] = None) -> User:\n        # Update in database\n        return User(id=id, name=name or \"Updated\", email=\"updated@example.com\", age=25)\n\n# Create schema\nschema = strawberry.Schema(query=Query, mutation=Mutation)\n\n# Add GraphQL router to FastAPI\napp = FastAPI()\ngraphql_app = GraphQLRouter(schema)\napp.include_router(graphql_app, prefix=\"/graphql\")\n\n# Example queries:\n# query {\n#   users {\n#     id\n#     name\n#     email\n#   }\n# }\n#\n# mutation {\n#   createUser(name: \"Alice\", email: \"alice@example.com\", age: 28) {\n#     id\n#     name\n#   }\n# }",
      code: "import strawberry\nfrom strawberry.fastapi import GraphQLRouter\nfrom typing import List, Optional\n\n# Define GraphQL types\n@strawberry.type\nclass User:\n    id: int\n    name: str\n    email: str\n    age: int\n\n@strawberry.type\nclass Post:\n    id: int\n    title: str\n    content: str\n    author_id: int\n\n# Queries\n@strawberry.type\nclass Query:\n    @strawberry.field\n    def user(self, id: int) -> Optional[User]:\n        # Fetch from database\n        return User(id=id, name=\"John\", email=\"john@example.com\", age=25)\n    \n    @strawberry.field\n    def users(self) -> List[User]:\n        return [\n            User(id=1, name=\"John\", email=\"john@example.com\", age=25),\n            User(id=2, name=\"Jane\", email=\"jane@example.com\", age=30),\n        ]\n    \n    @strawberry.field\n    def posts(self, author_id: Optional[int] = None) -> List[Post]:\n        posts = [\n            Post(id=1, title=\"First Post\", content=\"Content 1\", author_id=1),\n            Post(id=2, title=\"Second Post\", content=\"Content 2\", author_id=2),\n        ]\n        if author_id:\n            posts = [p for p in posts if p.author_id == author_id]\n        return posts\n\n# Mutations\n@strawberry.type\nclass Mutation:\n    @strawberry.mutation\n    def create_user(self, name: str, email: str, age: int) -> User:\n        # Save to database\n        return User(id=3, name=name, email=email, age=age)\n    \n    @strawberry.mutation\n    def update_user(self, id: int, name: Optional[str] = None) -> User:\n        # Update in database\n        return User(id=id, name=name or \"Updated\", email=\"updated@example.com\", age=25)\n\n# Create schema\nschema = strawberry.Schema(query=Query, mutation=Mutation)\n\n# Add GraphQL router to FastAPI\napp = FastAPI()\ngraphql_app = GraphQLRouter(schema)\napp.include_router(graphql_app, prefix=\"/graphql\")\n\n# Example queries:\n# query {\n#   users {\n#     id\n#     name\n#     email\n#   }\n# }\n#\n# mutation {\n#   createUser(name: \"Alice\", email: \"alice@example.com\", age: 28) {\n#     id\n#     name\n#   }\n# }",
      explanation: "GraphQL - idhu alternative to REST API. Client-ku avanga vendiyadha mattum request pannalam, unnecessary data varadhu.\nGraphQL vs REST:\nREST:\n\nMultiple endpoints: /users, /posts, /comments\nOver-fetching: Extra data varum\nUnder-fetching: Multiple requests venumaa irukum\n\nGraphQL:\n\nSingle endpoint: /graphql\nExact data mattum request pannalam\nOne request-la related data ellam fetch pannalam\n\nKey Concepts:\n1. Types:\n\nData structure define panradhu\n@strawberry.type decorator use pannunga\nPython type hints use pannunga\n\n2. Queries:\n\nData fetch panradhu (like GET in REST)\n@strawberry.field decorator\nParameters pass pannalam\n\n3. Mutations:\n\nData modify panradhu (like POST/PUT/DELETE)\n@strawberry.mutation decorator\nCreate, Update, Delete operations\n\n4. Schema:\n\nQuery & Mutation combine pannunga\nComplete API structure define pannum\n\nAdvantages:\n\nFlexible queries\nNo over-fetching/under-fetching\nStrong typing\nAuto-generated documentation (GraphiQL UI)\nReal-time subscriptions (WebSocket based)\n\nWhen to use:\n\nComplex data relationships\nMobile apps (bandwidth save pannum)\nMultiple frontends (React, React Native, etc.)\nRapid development\n\nWhen NOT to use:\n\nSimple CRUD APIs (REST is better)\nFile uploads (REST is easier)\nCaching (REST caching is simpler)"
    }
  },
  {
    id: 20,
    title: "How do you implement database transactions in FastAPI?",
    category: "Database Advanced",
    content: {
      question: "How do you implement database transactions in FastAPI?",
      answer: "pythonfrom sqlalchemy.orm import Session\nfrom fastapi import Depends, HTTPException\nfrom contextlib import contextmanager\n\n# Method 1: Basic transaction with try-except\n@app.post(\"/transfer\")\ndef transfer_money(\n    from_account: int,\n    to_account: int,\n    amount: float,\n    db: Session = Depends(get_db)\n):\n    try:\n        # Deduct from sender\n        sender = db.query(Account).filter(Account.id == from_account).first()\n        if sender.balance < amount:\n            raise HTTPException(status_code=400, detail=\"Insufficient balance\")\n        sender.balance -= amount\n        \n        # Add to receiver\n        receiver = db.query(Account).filter(Account.id == to_account).first()\n        receiver.balance += amount\n        \n        # Create transaction record\n        transaction = Transaction(\n            from_account=from_account,\n            to_account=to_account,\n            amount=amount\n        )\n        db.add(transaction)\n        \n        # Commit all changes\n        db.commit()\n        db.refresh(sender)\n        db.refresh(receiver)\n        \n        return {\"message\": \"Transfer successful\"}\n    \n    except Exception as e:\n        db.rollback()  # Rollback on error\n        raise HTTPException(status_code=500, detail=str(e))\n\n# Method 2: Context manager for transactions\n@contextmanager\ndef transaction_scope(db: Session):\n    try:\n        yield db\n        db.commit()\n    except Exception:\n        db.rollback()\n        raise\n    finally:\n        db.close()\n\n@app.post(\"/create-order\")\ndef create_order(order_data: OrderCreate):\n    db = SessionLocal()\n    with transaction_scope(db):\n        # Create order\n        order = Order(user_id=order_data.user_id, total=0)\n        db.add(order)\n        db.flush()  # Get order ID\n        \n        total = 0\n        # Create order items\n        for item in order_data.items:\n            order_item = OrderItem(\n                order_id=order.id,\n                product_id=item.product_id,\n                quantity=item.quantity,\n                price=item.price\n            )\n            db.add(order_item)\n            total += item.price * item.quantity\n            \n            # Update inventory\n            product = db.query(Product).filter(Product.id == item.product_id).first()\n            product.stock -= item.quantity\n        \n        order.total = total\n    \n    return {\"order_id\": order.id}\n\n# Method 3: Nested transactions (Savepoints)\n@app.post(\"/complex-operation\")\ndef complex_operation(db: Session = Depends(get_db)):\n    try:\n        # Main transaction\n        user = User(name=\"John\")\n        db.add(user)\n        db.flush()\n        \n        # Savepoint 1\n        db.begin_nested()\n        try:\n            profile = Profile(user_id=user.id, bio=\"Test bio\")\n            db.add(profile)\n            db.flush()\n        except Exception:\n            db.rollback()  # Rollback to savepoint\n            # Continue with main transaction\n        \n        # Savepoint 2\n        db.begin_nested()\n        try:\n            settings = Settings(user_id=user.id)\n            db.add(settings)\n            db.flush()\n        except Exception:\n            db.rollback()  # Rollback to savepoint\n        \n        db.commit()  # Commit main transaction\n        \n    except Exception:\n        db.rollback()  # Rollback everything\n        raise\n\n# Method 4: Read-only transactions\n@app.get(\"/reports\")\ndef get_reports(db: Session = Depends(get_db)):\n    # For heavy read operations\n    db.execute(\"SET TRANSACTION READ ONLY\")\n    \n    users_count = db.query(User).count()\n    orders_count = db.query(Order).count()\n    revenue = db.query(func.sum(Order.total)).scalar()\n    \n    return {\n        \"users\": users_count,\n        \"orders\": orders_count,\n        \"revenue\": revenue\n    }",
      code: "from sqlalchemy.orm import Session\nfrom fastapi import Depends, HTTPException\nfrom contextlib import contextmanager\n\n# Method 1: Basic transaction with try-except\n@app.post(\"/transfer\")\ndef transfer_money(\n    from_account: int,\n    to_account: int,\n    amount: float,\n    db: Session = Depends(get_db)\n):\n    try:\n        # Deduct from sender\n        sender = db.query(Account).filter(Account.id == from_account).first()\n        if sender.balance < amount:\n            raise HTTPException(status_code=400, detail=\"Insufficient balance\")\n        sender.balance -= amount\n        \n        # Add to receiver\n        receiver = db.query(Account).filter(Account.id == to_account).first()\n        receiver.balance += amount\n        \n        # Create transaction record\n        transaction = Transaction(\n            from_account=from_account,\n            to_account=to_account,\n            amount=amount\n        )\n        db.add(transaction)\n        \n        # Commit all changes\n        db.commit()\n        db.refresh(sender)\n        db.refresh(receiver)\n        \n        return {\"message\": \"Transfer successful\"}\n    \n    except Exception as e:\n        db.rollback()  # Rollback on error\n        raise HTTPException(status_code=500, detail=str(e))\n\n# Method 2: Context manager for transactions\n@contextmanager\ndef transaction_scope(db: Session):\n    try:\n        yield db\n        db.commit()\n    except Exception:\n        db.rollback()\n        raise\n    finally:\n        db.close()\n\n@app.post(\"/create-order\")\ndef create_order(order_data: OrderCreate):\n    db = SessionLocal()\n    with transaction_scope(db):\n        # Create order\n        order = Order(user_id=order_data.user_id, total=0)\n        db.add(order)\n        db.flush()  # Get order ID\n        \n        total = 0\n        # Create order items\n        for item in order_data.items:\n            order_item = OrderItem(\n                order_id=order.id,\n                product_id=item.product_id,\n                quantity=item.quantity,\n                price=item.price\n            )\n            db.add(order_item)\n            total += item.price * item.quantity\n            \n            # Update inventory\n            product = db.query(Product).filter(Product.id == item.product_id).first()\n            product.stock -= item.quantity\n        \n        order.total = total\n    \n    return {\"order_id\": order.id}\n\n# Method 3: Nested transactions (Savepoints)\n@app.post(\"/complex-operation\")\ndef complex_operation(db: Session = Depends(get_db)):\n    try:\n        # Main transaction\n        user = User(name=\"John\")\n        db.add(user)\n        db.flush()\n        \n        # Savepoint 1\n        db.begin_nested()\n        try:\n            profile = Profile(user_id=user.id, bio=\"Test bio\")\n            db.add(profile)\n            db.flush()\n        except Exception:\n            db.rollback()  # Rollback to savepoint\n            # Continue with main transaction\n        \n        # Savepoint 2\n        db.begin_nested()\n        try:\n            settings = Settings(user_id=user.id)\n            db.add(settings)\n            db.flush()\n        except Exception:\n            db.rollback()  # Rollback to savepoint\n        \n        db.commit()  # Commit main transaction\n        \n    except Exception:\n        db.rollback()  # Rollback everything\n        raise\n\n# Method 4: Read-only transactions\n@app.get(\"/reports\")\ndef get_reports(db: Session = Depends(get_db)):\n    # For heavy read operations\n    db.execute(\"SET TRANSACTION READ ONLY\")\n    \n    users_count = db.query(User).count()\n    orders_count = db.query(Order).count()\n    revenue = db.query(func.sum(Order.total)).scalar()\n    \n    return {\n        \"users\": users_count,\n        \"orders\": orders_count,\n        \"revenue\": revenue\n    }",
      explanation: "Database transactions - multiple operations-ah single unit-aa execute panradhu. Ellaam success aanaalum commit, edhavathu fail aanaalum ellathayum rollback.\nACID Properties:\n\nAtomicity: All or nothing (ellaam success or ellaam fail)\nConsistency: Data valid state-la irukum\nIsolation: Concurrent transactions interfere panna maatanga\nDurability: Committed data permanent-aa save aagidum\n\nTransaction Methods:\n1. Basic try-except:\n\nSimple & straightforward\ncommit() - changes save panradhu\nrollback() - changes undo panradhu\nException-la automatic-aa rollback\n\n2. Context Manager:\n\nClean code\nAutomatic commit/rollback\nResource management proper-aa irukum\nRecommended approach\n\n3. Savepoints:\n\nNested transactions\nPartial rollback possible\nComplex operations-ku useful\nExample: User create success, but profile create fail - user-ah keep pannalam\n\n4. Read-only:\n\nHeavy reports-ku\nPerformance better\nAccidental modifications prevent pannum\n\nBest Practices:\n\nTransactions short-aa vekanum (locks create aagidum)\nHeavy operations-ah transaction veliya vekanum\nNetwork calls transaction-kulla panna kudaadhu\nProper exception handling must\nConnection pooling use pannunga\nDeadlocks handle pannunga\n\nCommon Scenarios:\n\nMoney transfer (debit + credit)\nOrder creation (order + items + inventory update)\nUser registration (user + profile + settings)\nBatch operations\n\n\nQ21-30: Quick Advanced QuestionsOrchestrated advanced technical questions spanning performance optimization and async/await concepts.Let me continue with questions 21-30 covering more advanced topics concisely.Q21: What is dependency injection with yields in FastAPI?\nAnswer: Dependencies with yield allow setup and teardown code.\npythondef get_db():\n    db = SessionLocal()\n    try:\n        yield db  # Code before yield runs before request\n    finally:\n        db.close()  # Code after yield runs after response\nExplanation (Tanglish): yield use pannumbodhu, yield-kku munnadi code request start aagumbodhu run aagidum, yield aprm finally code response send pannathukku aprm run aagidum. Database connection open & close panna perfect."
    }
  },
  {
    id: 22,
    title: "How do you handle multiple databases in FastAPI?",
    category: "Database Advanced",
    content: {
      question: "How do you handle multiple databases in FastAPI?",
      explanation: "Different databases-ku different engines create pannunga. Separate dependency functions ezhudhunga. Route-la rendu dependencies use pannunga. Multi-tenant applications-ku, microservices-ku useful."
    }
  },
  {
    id: 23,
    title: "What is Background Task vs Celery? When to use what?",
    category: "Background Tasks",
    content: {
      question: "What is Background Task vs Celery? When to use what?",
      explanation: "Background tasks simple operations-ku - same server-layae run aagidum. Celery heavy operations-ku - separate workers, Redis/RabbitMQ venumaa irukum. Celery-la retry, scheduling, monitoring ellam built-in. Simple tasks-ku background tasks pothumaa irukum, complex tasks-ku Celery use pannunga."
    }
  },
  {
    id: 24,
    title: "How do you implement Server-Sent Events (SSE)?",
    category: "WebSockets & Real-time",
    content: {
      question: "How do you implement Server-Sent Events (SSE)?",
      explanation: "SSE - server irundhu client-ku continuous-aa data send panradhu. WebSocket mari, but one-way mattum (server to client). Real-time notifications, live updates-ku useful. Implementation easy, WebSocket-vida simple."
    }
  },
  {
    id: 25,
    title: "What is response model and response_model_exclude?",
    category: "API Design",
    content: {
      question: "What is response model and response_model_exclude?",
      explanation: "response_model - response format specify panradhu. response_model_exclude - specific fields hide panradhu. Password, sensitive data-va response-la include panna kudaadhu. Security-ku romba important."
    }
  },
  {
    id: 26,
    title: "How do you implement API Key authentication?",
    category: "API Design",
    content: {
      question: "How do you implement API Key authentication?",
      explanation: "API Key - simple authentication method. Header-la key anuppunga. Database-la store panni validate pannunga. Rate limiting-oda combine pannunga. Third-party integrations-ku useful. JWT-vida simple, but less secure."
    }
  },
  {
    id: 27,
    title: "What is HTTPException vs custom exception?",
    category: "API Design",
    content: {
      question: "What is HTTPException vs custom exception?",
      explanation: "HTTPException standard HTTP errors-ku use pannunga. Custom exceptions business-specific errors-ku. Example: \"InsufficientBalanceException\", \"OrderAlreadyShippedException\" - idhu business logic errors, custom exception create pannunga."
    }
  },
  {
    id: 28,
    title: "How do you implement request/response logging?",
    category: "API Design",
    content: {
      question: "How do you implement request/response logging?",
      explanation: "Middleware use panni ellaa requests-um log pannunga. Request method, URL, status code, response time ellam log pannunga. Production-la monitoring-ku must. ELK stack (Elasticsearch, Logstash, Kibana) integrate pannalam."
    }
  },
  {
    id: 29,
    title: "What is schema_extra in Pydantic Config?",
    category: "API Design",
    content: {
      question: "What is schema_extra in Pydantic Config?",
      explanation: "schema_extra - Swagger UI-la example data show pannum. Users-ku helpful-aa irukum, API test panna easy. Multiple examples kudukalam. Documentation quality improve aagidum."
    }
  },
  {
    id: 30,
    title: "How do you handle file uploads with validation?",
    category: "File Operations",
    content: {
      question: "How do you handle file uploads with validation?",
      explanation: "File upload-la validation must: file type check pannunga, size limit set pannunga, malicious files scan pannunga. Production-la cloud storage use pannunga. Virus scanning add pannunga important files-ku.\n\nSection 3: Performance Optimization (Questions 31-45)"
    }
  },
  {
    id: 31,
    title: "How do you implement caching in FastAPI?",
    category: "Performance & Optimization",
    content: {
      question: "How do you implement caching in FastAPI?",
      answer: "pythonfrom fastapi_cache import FastAPICache\nfrom fastapi_cache.backends.redis import RedisBackend\nfrom fastapi_cache.decorator import cache\nfrom redis import asyncio as aioredis\n\n# Initialize cache\n@app.on_event(\"startup\")\nasync def startup():\n    redis = aioredis.from_url(\"redis://localhost\")\n    FastAPICache.init(RedisBackend(redis), prefix=\"fastapi-cache\")\n\n# Cache endpoint\n@app.get(\"/users/{user_id}\")\n@cache(expire=60)  # Cache for 60 seconds\nasync def get_user(user_id: int):\n    # Expensive database query\n    user = await fetch_user_from_db(user_id)\n    return user\n\n# Cache with custom key\n@app.get(\"/products\")\n@cache(expire=300, key_builder=lambda *args, **kwargs: f\"products:{kwargs.get('category')}\")\nasync def get_products(category: str = None):\n    return await fetch_products(category)\n\n# Manual cache management\nfrom fastapi_cache import caches\n\n@app.post(\"/users\")\nasync def create_user(user: UserCreate):\n    new_user = await save_user(user)\n    # Invalidate cache\n    await caches.get('default').clear(namespace=\"users\")\n    return new_user\n\n# Response caching with ETags\nfrom fastapi import Response\n\n@app.get(\"/data\")\nasync def get_data(response: Response):\n    data = expensive_computation()\n    etag = generate_etag(data)\n    response.headers[\"ETag\"] = etag\n    response.headers[\"Cache-Control\"] = \"max-age=3600\"\n    return data",
      code: "from fastapi_cache import FastAPICache\nfrom fastapi_cache.backends.redis import RedisBackend\nfrom fastapi_cache.decorator import cache\nfrom redis import asyncio as aioredis\n\n# Initialize cache\n@app.on_event(\"startup\")\nasync def startup():\n    redis = aioredis.from_url(\"redis://localhost\")\n    FastAPICache.init(RedisBackend(redis), prefix=\"fastapi-cache\")\n\n# Cache endpoint\n@app.get(\"/users/{user_id}\")\n@cache(expire=60)  # Cache for 60 seconds\nasync def get_user(user_id: int):\n    # Expensive database query\n    user = await fetch_user_from_db(user_id)\n    return user\n\n# Cache with custom key\n@app.get(\"/products\")\n@cache(expire=300, key_builder=lambda *args, **kwargs: f\"products:{kwargs.get('category')}\")\nasync def get_products(category: str = None):\n    return await fetch_products(category)\n\n# Manual cache management\nfrom fastapi_cache import caches\n\n@app.post(\"/users\")\nasync def create_user(user: UserCreate):\n    new_user = await save_user(user)\n    # Invalidate cache\n    await caches.get('default').clear(namespace=\"users\")\n    return new_user\n\n# Response caching with ETags\nfrom fastapi import Response\n\n@app.get(\"/data\")\nasync def get_data(response: Response):\n    data = expensive_computation()\n    etag = generate_etag(data)\n    response.headers[\"ETag\"] = etag\n    response.headers[\"Cache-Control\"] = \"max-age=3600\"\n    return data",
      explanation: "Caching - repeated requests-ku same response send panradhu, database hit panna venaam.\nCaching Strategies:\n1. Redis Cache:\n\nDistributed caching (multiple servers)\nFast response\nTTL (Time To Live) set pannalam\nMost common approach\n\n2. In-Memory Cache:\n\nSingle server\nVery fast\nLimited storage\nDevelopment-ku use pannalam\n\n3. Response Cache (ETags):\n\nBrowser cache\nBandwidth save pannum\nCache-Control headers use pannunga\n\nWhen to Cache:\n\nExpensive database queries\nComplex computations\nExternal API calls\nStatic content\nReport generation\n\nWhen NOT to Cache:\n\nUser-specific data (unless keyed by user)\nReal-time data (stock prices, live scores)\nFrequently changing data\nSensitive data\n\nCache Invalidation:\n\nTime-based (TTL)\nEvent-based (data updated aanaa clear pannunga)\nManual (admin actions)\n\nBest Practices:\n\nShort TTL for changing data\nLong TTL for static data\nCache key proper-aa design pannunga\nMonitor cache hit ratio\nImplement cache warming (preload important data)\nHandle cache failures gracefully\n\nPerformance Impact:\n\n10-100x faster responses\nReduced database load\nLower server costs\nBetter user experience"
    }
  },
  {
    id: 32,
    title: "How do you optimize database queries with eager loading?",
    category: "Miscellaneous",
    content: {
      question: "How do you optimize database queries with eager loading?",
      answer: "pythonfrom sqlalchemy.orm import joinedload, selectinload, subqueryload\n\n# N+1 Query Problem (BAD)\n@app.get(\"/users\")\ndef get_users_bad(db: Session = Depends(get_db)):\n    users = db.query(User).all()\n    result = []\n    for user in users:  # N+1: 1 query + N queries for posts\n        result.append({\n            \"user\": user,\n            \"posts\": user.posts  # Separate query for each user\n        })\n    return result\n\n# Solution 1: Joined Load (Single Query)\n@app.get(\"/users/optimized1\")\ndef get_users_joined(db: Session = Depends(get_db)):\n    users = db.query(User).options(\n        joinedload(User.posts)\n    ).all()\n    return users\n\n# Solution 2: Select In Load (Two Queries)\n@app.get(\"/users/optimized2\")\ndef get_users_selectin(db: Session = Depends(get_db)):\n    users = db.query(User).options(\n        selectinload(User.posts)\n    ).all()\n    return users\n\n# Multiple relationships\n@app.get(\"/users/with-all\")\ndef get_users_with_all(db: Session = Depends(get_db)):\n    users = db.query(User).options(\n        joinedload(User.posts).joinedload(Post.comments),\n        joinedload(User.profile),\n        selectinload(User.orders)\n    ).all()\n    return users\n\n# Pagination with eager loading\n@app.get(\"/users/paginated\")\ndef get_users_paginated(\n    skip: int = 0,\n    limit: int = 10,\n    db: Session = Depends(get_db)\n):\n    users = db.query(User).options(\n        selectinload(User.posts)\n    ).offset(skip).limit(limit).all()\n    return users\n\n# Lazy loading control\nclass User(Base):\n    __tablename__ = \"users\"\n    id = Column(Integer, primary_key=True)\n    posts = relationship(\"Post\", lazy=\"select\")  # Default lazy\n    # lazy options: 'select', 'joined', 'subquery', 'selectin', 'dynamic'\n\n\n**",
      code: "from sqlalchemy.orm import joinedload, selectinload, subqueryload\n\n# N+1 Query Problem (BAD)\n@app.get(\"/users\")\ndef get_users_bad(db: Session = Depends(get_db)):\n    users = db.query(User).all()\n    result = []\n    for user in users:  # N+1: 1 query + N queries for posts\n        result.append({\n            \"user\": user,\n            \"posts\": user.posts  # Separate query for each user\n        })\n    return result\n\n# Solution 1: Joined Load (Single Query)\n@app.get(\"/users/optimized1\")\ndef get_users_joined(db: Session = Depends(get_db)):\n    users = db.query(User).options(\n        joinedload(User.posts)\n    ).all()\n    return users\n\n# Solution 2: Select In Load (Two Queries)\n@app.get(\"/users/optimized2\")\ndef get_users_selectin(db: Session = Depends(get_db)):\n    users = db.query(User).options(\n        selectinload(User.posts)\n    ).all()\n    return users\n\n# Multiple relationships\n@app.get(\"/users/with-all\")\ndef get_users_with_all(db: Session = Depends(get_db)):\n    users = db.query(User).options(\n        joinedload(User.posts).joinedload(Post.comments),\n        joinedload(User.profile),\n        selectinload(User.orders)\n    ).all()\n    return users\n\n# Pagination with eager loading\n@app.get(\"/users/paginated\")\ndef get_users_paginated(\n    skip: int = 0,\n    limit: int = 10,\n    db: Session = Depends(get_db)\n):\n    users = db.query(User).options(\n        selectinload(User.posts)\n    ).offset(skip).limit(limit).all()\n    return users\n\n# Lazy loading control\nclass User(Base):\n    __tablename__ = \"users\"\n    id = Column(Integer, primary_key=True)\n    posts = relationship(\"Post\", lazy=\"select\")  # Default lazy\n    # lazy options: 'select', 'joined', 'subquery', 'selectin', 'dynamic'\n```\n\n**",
      explanation: "**\nN+1 problem - oru query users fetch panna, aprom each user-kku separate query posts fetch panna. 100 users-na 101 queries! Idhu romba slow.\n\n**Eager Loading Solutions:**\n\n**1. joinedload:**\n- Single SQL query with JOIN\n- One-to-one relationships-ku best\n- Large datasets-la memory use jasthi aagidum\n\n**2. selectinload:**\n- Two separate queries\n- One-to-many relationships-ku better\n- Large datasets handle pannalam\n\n**3. subqueryload:**\n- Subquery use pannuradhu\n- Complex scenarios-ku\n\n**Comparison:**\n```\nN+1 (Bad): 101 queries for 100 users\njoinedload: 1 query\nselectinload: 2 queries\nWhen to use what:\n\njoinedload: One-to-one (User -> Profile)\nselectinload: One-to-many (User -> Posts)\nlazy='dynamic': Filter/pagination needed (large collections)\n\nPerformance Tips:\n\nAvoid loading unnecessary relationships\nUse pagination with eager loading\nMonitor query count (SQL logging enable pannunga)\nIndex foreign keys properly\n\nDatabase Impact:\n\nResponse time: 1000ms \u2192 50ms\nDatabase connections: 100 \u2192 2\nMemory usage: Monitor & optimize"
    }
  },
  {
    id: 33,
    title: "How do you implement connection pooling?",
    category: "Miscellaneous",
    content: {
      question: "How do you implement connection pooling?",
      answer: "pythonfrom sqlalchemy import create_engine\nfrom sqlalchemy.pool import QueuePool\n\n# Database connection pooling\nengine = create_engine(\n    \"postgresql://user:password@localhost/dbname\",\n    poolclass=QueuePool,\n    pool_size=20,           # Normal connections\n    max_overflow=10,        # Extra connections when needed\n    pool_timeout=30,        # Wait time for connection\n    pool_recycle=3600,      # Recycle connections after 1 hour\n    pool_pre_ping=True,     # Test connections before use\n    echo_pool=True          # Log pool operations (debug only)\n)\n\n# Redis connection pooling\nimport redis\nfrom redis.connection import ConnectionPool\n\nredis_pool = ConnectionPool(\n    host='localhost',\n    port=6379,\n    db=0,\n    max_connections=50,\n    decode_responses=True\n)\n\nredis_client = redis.Redis(connection_pool=redis_pool)\n\n# HTTP connection pooling\nimport httpx\n\n# Reuse HTTP client\nhttp_client = httpx.AsyncClient(\n    limits=httpx.Limits(\n        max_connections=100,\n        max_keepalive_connections=20\n    ),\n    timeout=30.0\n)\n\n@app.on_event(\"startup\")\nasync def startup():\n    global http_client\n    http_client = httpx.AsyncClient()\n\n@app.on_event(\"shutdown\")\nasync def shutdown():\n    await http_client.aclose()\n\n@app.get(\"/external-api\")\nasync def call_external():\n    response = await http_client.get(\"https://api.example.com/data\")\n    return response.json()\n\n# Monitor pool status\n@app.get(\"/pool-status\")\ndef get_pool_status():\n    return {\n        \"pool_size\": engine.pool.size(),\n        \"checked_in\": engine.pool.checkedin(),\n        \"checked_out\": engine.pool.checkedout(),\n        \"overflow\": engine.pool.overflow()\n    }",
      code: "from sqlalchemy import create_engine\nfrom sqlalchemy.pool import QueuePool\n\n# Database connection pooling\nengine = create_engine(\n    \"postgresql://user:password@localhost/dbname\",\n    poolclass=QueuePool,\n    pool_size=20,           # Normal connections\n    max_overflow=10,        # Extra connections when needed\n    pool_timeout=30,        # Wait time for connection\n    pool_recycle=3600,      # Recycle connections after 1 hour\n    pool_pre_ping=True,     # Test connections before use\n    echo_pool=True          # Log pool operations (debug only)\n)\n\n# Redis connection pooling\nimport redis\nfrom redis.connection import ConnectionPool\n\nredis_pool = ConnectionPool(\n    host='localhost',\n    port=6379,\n    db=0,\n    max_connections=50,\n    decode_responses=True\n)\n\nredis_client = redis.Redis(connection_pool=redis_pool)\n\n# HTTP connection pooling\nimport httpx\n\n# Reuse HTTP client\nhttp_client = httpx.AsyncClient(\n    limits=httpx.Limits(\n        max_connections=100,\n        max_keepalive_connections=20\n    ),\n    timeout=30.0\n)\n\n@app.on_event(\"startup\")\nasync def startup():\n    global http_client\n    http_client = httpx.AsyncClient()\n\n@app.on_event(\"shutdown\")\nasync def shutdown():\n    await http_client.aclose()\n\n@app.get(\"/external-api\")\nasync def call_external():\n    response = await http_client.get(\"https://api.example.com/data\")\n    return response.json()\n\n# Monitor pool status\n@app.get(\"/pool-status\")\ndef get_pool_status():\n    return {\n        \"pool_size\": engine.pool.size(),\n        \"checked_in\": engine.pool.checkedin(),\n        \"checked_out\": engine.pool.checkedout(),\n        \"overflow\": engine.pool.overflow()\n    }",
      explanation: "Connection pooling - database connections reuse panradhu. Every request-ku new connection create panna romba slow. Pool maintain pannunga, connections reuse pannunga.\nPool Parameters:\npool_size:\n\nNormal connections count\nAlways available connections\nTypical: 20-50\n\nmax_overflow:\n\nExtra connections when busy\nTemporary connections\nTotal = pool_size + max_overflow\n\npool_timeout:\n\nWait time for connection\nNo connection available na wait pannum\nTimeout aanaa error throw pannum\n\npool_recycle:\n\nConnection lifetime\nStale connections avoid panradhu\nDatabase timeout-vida kammi vekanum\n\npool_pre_ping:\n\nConnection valid-aa irukka check pannum\nBroken connections avoid pannum\nSlight overhead but safer\n\nBest Practices:\n\nPool size = (concurrent requests * average query time) / target response time\nMonitor pool metrics\nTune based on load\nDifferent pools for read/write (master/slave)\nConnection leaks check pannunga (close pannitheengala)\n\nCommon Issues:\n\nPool exhaustion (increase pool_size)\nConnection timeouts (tune pool_timeout)\nStale connections (use pool_recycle)\nMemory leaks (proper cleanup)\n\nPerformance Impact:\n\nConnection time: 100ms \u2192 1ms\nConcurrent users: 10 \u2192 1000\nResource usage: Optimized"
    }
  },
  {
    id: 34,
    title: "How do you implement async database operations?",
    category: "Miscellaneous",
    content: {
      question: "How do you implement async database operations?",
      answer: "pythonfrom sqlalchemy.ext.asyncio import create_async_engine, AsyncSession\nfrom sqlalchemy.ext.asyncio import async_sessionmaker\nfrom databases import Database\n\n# Method 1: SQLAlchemy Async\nDATABASE_URL = \"postgresql+asyncpg://user:pass@localhost/db\"\n\nasync_engine = create_async_engine(DATABASE_URL, echo=True)\nasync_session = async_sessionmaker(async_engine, class_=AsyncSession)\n\nasync def get_async_db():\n    async with async_session() as session:\n        yield session\n\n@app.get(\"/users/{user_id}\")\nasync def get_user_async(user_id: int, db: AsyncSession = Depends(get_async_db)):\n    result = await db.execute(select(User).where(User.id == user_id))\n    user = result.scalar_one_or_none()\n    return user\n\n@app.post(\"/users\")\nasync def create_user_async(user: UserCreate, db: AsyncSession = Depends(get_async_db)):\n    new_user = User(**user.dict())\n    db.add(new_user)\n    await db.commit()\n    await db.refresh(new_user)\n    return new_user\n\n# Method 2: Databases library\ndatabase = Database(DATABASE_URL)\n\n@app.on_event(\"startup\")\nasync def startup():\n    await database.connect()\n\n@app.on_event(\"shutdown\")\nasync def shutdown():\n    await database.disconnect()\n\n@app.get(\"/users\")\nasync def get_all_users():\n    query = \"SELECT * FROM users\"\n    results = await database.fetch_all(query)\n    return results\n\n# Concurrent database operations\nimport asyncio\n\n@app.get(\"/dashboard\")\nasync def get_dashboard():\n    # Run multiple queries concurrently\n    users_task = database.fetch_all(\"SELECT COUNT(*) FROM users\")\n    orders_task = database.fetch_all(\"SELECT COUNT(*) FROM orders\")\n    revenue_task = database.fetch_all(\"SELECT SUM(total) FROM orders\")\n    \n    users, orders, revenue = await asyncio.gather(\n        users_task,\n        orders_task,\n        revenue_task\n    )\n    \n    return {\n        \"users\": users[0][0],\n        \"orders\": orders[0][0],\n        \"revenue\": revenue[0][0]\n    }\n\n# Transactions with async\n@app.post(\"/transfer\")\nasync def transfer_money(transfer: TransferData, db: AsyncSession = Depends(get_async_db)):\n    async with db.begin():  # Automatic commit/rollback\n        # Deduct from sender\n        sender = await db.get(Account, transfer.from_account)\n        sender.balance -= transfer.amount\n        \n        # Add to receiver\n        receiver = await db.get(Account, transfer.to_account)\n        receiver.balance += transfer.amount\n        \n        # Create transaction record\n        txn = Transaction(**transfer.dict())\n        db.add(txn)\n    \n    return {\"status\": \"success\"}\n\n\n**",
      code: "from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession\nfrom sqlalchemy.ext.asyncio import async_sessionmaker\nfrom databases import Database\n\n# Method 1: SQLAlchemy Async\nDATABASE_URL = \"postgresql+asyncpg://user:pass@localhost/db\"\n\nasync_engine = create_async_engine(DATABASE_URL, echo=True)\nasync_session = async_sessionmaker(async_engine, class_=AsyncSession)\n\nasync def get_async_db():\n    async with async_session() as session:\n        yield session\n\n@app.get(\"/users/{user_id}\")\nasync def get_user_async(user_id: int, db: AsyncSession = Depends(get_async_db)):\n    result = await db.execute(select(User).where(User.id == user_id))\n    user = result.scalar_one_or_none()\n    return user\n\n@app.post(\"/users\")\nasync def create_user_async(user: UserCreate, db: AsyncSession = Depends(get_async_db)):\n    new_user = User(**user.dict())\n    db.add(new_user)\n    await db.commit()\n    await db.refresh(new_user)\n    return new_user\n\n# Method 2: Databases library\ndatabase = Database(DATABASE_URL)\n\n@app.on_event(\"startup\")\nasync def startup():\n    await database.connect()\n\n@app.on_event(\"shutdown\")\nasync def shutdown():\n    await database.disconnect()\n\n@app.get(\"/users\")\nasync def get_all_users():\n    query = \"SELECT * FROM users\"\n    results = await database.fetch_all(query)\n    return results\n\n# Concurrent database operations\nimport asyncio\n\n@app.get(\"/dashboard\")\nasync def get_dashboard():\n    # Run multiple queries concurrently\n    users_task = database.fetch_all(\"SELECT COUNT(*) FROM users\")\n    orders_task = database.fetch_all(\"SELECT COUNT(*) FROM orders\")\n    revenue_task = database.fetch_all(\"SELECT SUM(total) FROM orders\")\n    \n    users, orders, revenue = await asyncio.gather(\n        users_task,\n        orders_task,\n        revenue_task\n    )\n    \n    return {\n        \"users\": users[0][0],\n        \"orders\": orders[0][0],\n        \"revenue\": revenue[0][0]\n    }\n\n# Transactions with async\n@app.post(\"/transfer\")\nasync def transfer_money(transfer: TransferData, db: AsyncSession = Depends(get_async_db)):\n    async with db.begin():  # Automatic commit/rollback\n        # Deduct from sender\n        sender = await db.get(Account, transfer.from_account)\n        sender.balance -= transfer.amount\n        \n        # Add to receiver\n        receiver = await db.get(Account, transfer.to_account)\n        receiver.balance += transfer.amount\n        \n        # Create transaction record\n        txn = Transaction(**transfer.dict())\n        db.add(txn)\n    \n    return {\"status\": \"success\"}\n```\n\n**",
      explanation: "**\nAsync database - I/O operations wait panna venaam, other requests handle pannalam. Performance romba increase aagidum.\n\n**Sync vs Async:**\n\n**Synchronous (blocking):**\n```\nRequest 1: Query (100ms) \u2192 Wait \u2192 Response\nRequest 2: Wait \u2192 Query (100ms) \u2192 Wait \u2192 Response\nTotal: 200ms\n```\n\n**Asynchronous (non-blocking):**\n```\nRequest 1: Query (100ms) \u2192 Response\nRequest 2: Query (100ms) \u2192 Response (concurrent)\nTotal: 100ms\nKey Differences:\nSync:\n\ndef function\nSession\nBlocking I/O\nSimple code\n\nAsync:\n\nasync def function\nAsyncSession\nNon-blocking I/O\nBetter performance\nSlightly complex\n\nWhen to use Async:\n\nHigh concurrency needed\nI/O-bound operations (database, external APIs)\nReal-time applications\nMicroservices\n\nWhen NOT to use:\n\nCPU-bound operations (calculations)\nSimple CRUD apps (overkill)\nSync libraries use pananum\n\nasyncio.gather:\nMultiple operations parallel-aa run pannuradhu. 3 queries 300ms eduthaalum, concurrent-aa 100ms-la complete aagidum.\nPerformance Impact:\n\nRequests per second: 100 \u2192 1000\nResponse time: 200ms \u2192 50ms\nCPU usage: Efficient\n\nImportant:\n\nawait keyword must for async operations\nConnection pooling async-layum important\nError handling proper-aa pannunga"
    }
  },
  {
    id: 35,
    title: "How do you optimize API response time?",
    category: "Performance & Optimization",
    content: {
      question: "How do you optimize API response time?",
      answer: "python# 1. Database Query Optimization\nfrom sqlalchemy import Index\n\nclass User(Base):\n    __tablename__ = \"users\"\n    id = Column(Integer, primary_key=True)\n    email = Column(String, index=True)  # Add index\n    created_at = Column(DateTime, index=True)\n    \n    __table_args__ = (\n        Index('idx_email_created', 'email', 'created_at'),  # Composite index\n    )\n\n# 2. Lazy Loading / Pagination\n@app.get(\"/users\")\ndef get_users(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):\n    users = db.query(User).offset(skip).limit(limit).all()\n    return users\n\n# 3. Field Selection (Partial Response)\nfrom pydantic import BaseModel\n\nclass UserBasic(BaseModel):\n    id: int\n    name: str\n    # Exclude heavy fields like bio, profile_image\n\n@app.get(\"/users\", response_model=List[UserBasic])\ndef get_users_basic(db: Session = Depends(get_db)):\n    return db.query(User).all()\n\n# 4. Response Compression\nfrom fastapi.middleware.gzip import GZIPMiddleware\n\napp.add_middleware(GZIPMiddleware, minimum_size=1000)\n\n# 5. CDN for Static Files\nfrom fastapi.staticfiles import StaticFiles\n\napp.mount(\"/static\", StaticFiles(directory=\"static\"), name=\"static\")\n\n# 6. Background Processing\nfrom fastapi import BackgroundTasks\n\ndef send_email(email: str):\n    # Heavy operation\n    time.sleep(5)\n\n@app.post(\"/register\")\ndef register(user: UserCreate, background_tasks: BackgroundTasks):\n    # Fast response\n    background_tasks.add_task(send_email, user.email)\n    return {\"message\": \"User registered\"}\n\n# 7. Database Connection Pooling (covered in Q33)\n\n# 8. Caching (covered in Q31)\n\n# 9. Async Operations (covered in Q34)\n\n# 10. Profile & Monitor\nimport time\n\n@app.middleware(\"http\")\nasync def add_process_time(request: Request, call_next):\n    start = time.time()\n    response = await call_next(request)\n    duration = time.time() - start\n    response.headers[\"X-Process-Time\"] = str(duration)\n    \n    # Log slow requests\n    if duration > 1.0:\n        logger.warning(f\"Slow request: {request.url} took {duration:.2f}s\")\n    \n    return response\n\n# 11. Load Balancing (Nginx config)\n# upstream fastapi {\n#     server app1:8000;\n#     server app2:8000;\n#     server app3:8000;\n# }",
      code: "# 1. Database Query Optimization\nfrom sqlalchemy import Index\n\nclass User(Base):\n    __tablename__ = \"users\"\n    id = Column(Integer, primary_key=True)\n    email = Column(String, index=True)  # Add index\n    created_at = Column(DateTime, index=True)\n    \n    __table_args__ = (\n        Index('idx_email_created', 'email', 'created_at'),  # Composite index\n    )\n\n# 2. Lazy Loading / Pagination\n@app.get(\"/users\")\ndef get_users(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):\n    users = db.query(User).offset(skip).limit(limit).all()\n    return users\n\n# 3. Field Selection (Partial Response)\nfrom pydantic import BaseModel\n\nclass UserBasic(BaseModel):\n    id: int\n    name: str\n    # Exclude heavy fields like bio, profile_image\n\n@app.get(\"/users\", response_model=List[UserBasic])\ndef get_users_basic(db: Session = Depends(get_db)):\n    return db.query(User).all()\n\n# 4. Response Compression\nfrom fastapi.middleware.gzip import GZIPMiddleware\n\napp.add_middleware(GZIPMiddleware, minimum_size=1000)\n\n# 5. CDN for Static Files\nfrom fastapi.staticfiles import StaticFiles\n\napp.mount(\"/static\", StaticFiles(directory=\"static\"), name=\"static\")\n\n# 6. Background Processing\nfrom fastapi import BackgroundTasks\n\ndef send_email(email: str):\n    # Heavy operation\n    time.sleep(5)\n\n@app.post(\"/register\")\ndef register(user: UserCreate, background_tasks: BackgroundTasks):\n    # Fast response\n    background_tasks.add_task(send_email, user.email)\n    return {\"message\": \"User registered\"}\n\n# 7. Database Connection Pooling (covered in Q33)\n\n# 8. Caching (covered in Q31)\n\n# 9. Async Operations (covered in Q34)\n\n# 10. Profile & Monitor\nimport time\n\n@app.middleware(\"http\")\nasync def add_process_time(request: Request, call_next):\n    start = time.time()\n    response = await call_next(request)\n    duration = time.time() - start\n    response.headers[\"X-Process-Time\"] = str(duration)\n    \n    # Log slow requests\n    if duration > 1.0:\n        logger.warning(f\"Slow request: {request.url} took {duration:.2f}s\")\n    \n    return response\n\n# 11. Load Balancing (Nginx config)\n# upstream fastapi {\n#     server app1:8000;\n#     server app2:8000;\n#     server app3:8000;\n# }",
      explanation: "API response time optimize panna multiple strategies irukku:\n1. Database Optimization:\n\nIndexes add pannunga (WHERE, ORDER BY, JOIN columns-ku)\nComposite indexes for multi-column queries\nQuery plan analyze pannunga (EXPLAIN)\nN+1 problem avoid pannunga\n\n2. Pagination:\n\nLarge datasets-ah chunks-aa send pannunga\nLimit default value set pannunga\nCursor-based pagination for large tables\n\n3. Field Selection:\n\nUnnecessary fields exclude pannunga\nHeavy fields (images, large text) separate endpoint-la kudukalam\nGraphQL-style field selection implement pannalam\n\n4. Compression:\n\nGZIP middleware enable pannunga\n1000 bytes-ku mela compress pannunga\nBandwidth save aagidum, speed increase\n\n5. CDN:\n\nStatic files (images, CSS, JS) CDN-la host pannunga\nGeographically close servers\nCaching automatic\n\n6. Background Tasks:\n\nEmail, notifications, reports background-la run pannunga\nUser wait panna venaam\nImmediate response send pannunga\n\n7-9: Connection pooling, caching, async (separate questions)\n10. Monitoring:\n\nResponse time track pannunga\nSlow queries identify pannunga\nAPM tools use pannunga (New Relic, DataDog)\n\n11. Load Balancing:\n\nMultiple servers\nTraffic distribute pannunga\nHorizontal scaling\n\nTarget Response Times:\n\nSimple GET: < 50ms\nComplex queries: < 200ms\nPOST/PUT: < 500ms\nHeavy operations: Background task\n\nBottleneck Identification:\n\nDatabase queries (70% of cases)\nExternal API calls\nLarge payload processing\nCPU-intensive operations\n\n\nQ36-45: Quick Performance Questions"
    }
  },
  {
    id: 36,
    title: "What is database indexing and when to use?",
    category: "Performance & Optimization",
    content: {
      question: "What is database indexing and when to use?",
    }
  },
  {
    id: 37,
    title: "How do you handle large payload responses?",
    category: "Performance & Optimization",
    content: {
      question: "How do you handle large payload responses?",
    }
  },
  {
    id: 38,
    title: "What is the difference between sync and async endpoints?",
    category: "Performance & Optimization",
    content: {
      question: "What is the difference between sync and async endpoints?",
    }
  },
  {
    id: 39,
    title: "How do you implement request timeout?",
    category: "Performance & Optimization",
    content: {
      question: "How do you implement request timeout?",
    }
  },
  {
    id: 40,
    title: "What is the purpose of anyio vs asyncio?",
    category: "Performance & Optimization",
    content: {
      question: "What is the purpose of anyio vs asyncio?",
    }
  },
  {
    id: 41,
    title: "How do you optimize JSON serialization?",
    category: "Performance & Optimization",
    content: {
      question: "How do you optimize JSON serialization?",
    }
  },
  {
    id: 42,
    title: "What is lazy loading in SQLAlchemy?",
    category: "Performance & Optimization",
    content: {
      question: "What is lazy loading in SQLAlchemy?",
    }
  },
  {
    id: 43,
    title: "How do you handle concurrent database writes?",
    category: "Performance & Optimization",
    content: {
      question: "How do you handle concurrent database writes?",
    }
  },
  {
    id: 44,
    title: "What is the impact of middleware on performance?",
    category: "Performance & Optimization",
    content: {
      question: "What is the impact of middleware on performance?",
    }
  },
  {
    id: 45,
    title: "How do you implement API response caching in frontend?",
    category: "Performance & Optimization",
    content: {
      question: "How do you implement API response caching in frontend?",
    }
  },
  {
    id: 46,
    title: "What is async/await and how does it work?",
    category: "Async Programming",
    content: {
      question: "What is async/await and how does it work?",
      answer: "python# Synchronous (blocking)\ndef fetch_data():\n    time.sleep(2)  # Blocks entire thread\n    return \"data\"\n\n# Asynchronous (non-blocking)\nasync def fetch_data_async():\n    await asyncio.sleep(2)  # Releases control\n    return \"data\"\n\n# Event loop example\nasync def main():\n    # Sequential\n    data1 = await fetch_data_async()\n    data2 = await fetch_data_async()\n    # Total: 4 seconds\n    \n    # Concurrent\n    data1, data2 = await asyncio.gather(\n        fetch_data_async(),\n        fetch_data_async()\n    )\n    # Total: 2 seconds (parallel)\n\n# FastAPI automatically handles event loop\n@app.get(\"/data\")\nasync def get_data():\n    result = await fetch_from_db()\n    return result",
      code: "# Synchronous (blocking)\ndef fetch_data():\n    time.sleep(2)  # Blocks entire thread\n    return \"data\"\n\n# Asynchronous (non-blocking)\nasync def fetch_data_async():\n    await asyncio.sleep(2)  # Releases control\n    return \"data\"\n\n# Event loop example\nasync def main():\n    # Sequential\n    data1 = await fetch_data_async()\n    data2 = await fetch_data_async()\n    # Total: 4 seconds\n    \n    # Concurrent\n    data1, data2 = await asyncio.gather(\n        fetch_data_async(),\n        fetch_data_async()\n    )\n    # Total: 2 seconds (parallel)\n\n# FastAPI automatically handles event loop\n@app.get(\"/data\")\nasync def get_data():\n    result = await fetch_from_db()\n    return result",
      explanation: "Synchronous (Sync):\n\nStep-by-step execute aagidum\nOru operation complete aanathukku aprm next\nI/O wait pannumbodhu CPU idle-aa irukum\nSimple, but slow for I/O operations\n\nAsynchronous (Async):\n\nNon-blocking execution\nWait pannumbodhu other work pannalam\nEvent loop manage pannum\nI/O-bound tasks-ku perfect\n\nHow it works:\n\nasync def - function async-nu declare pannum\nawait - I/O operation start panni control release pannum\nEvent loop - ready aana tasks execute pannum\nOperation complete aanaa callback\n\nKey Terms:\nCoroutine:\n\nasync def function\nawait use panna venumaa irukum\nPausable function\n\nEvent Loop:\n\nBackground thread\nTasks schedule & execute pannum\nFastAPI automatic-aa handle pannum\n\nTask:\n\nRunning coroutine\nConcurrent execution possible\n\nawait:\n\nPause point\nOther tasks run pannalam\nValue return aagidum\n\nWhen to use:\n\nDatabase queries\nHTTP requests\nFile I/O\nNetwork operations\nAny blocking I/O\n\nWhen NOT to use:\n\nCPU-intensive operations (calculations, loops)\nSync libraries use pananum-na\nSimple apps (added complexity)\n\nCommon Mistake:\npython# Wrong - await missing\nasync def bad_example():\n    result = fetch_data_async()  # Returns coroutine, not value\n\n# Correct\nasync def good_example():\n    result = await fetch_data_async()  # Actually waits & gets value"
    }
  },
  {
    id: 47,
    title: "What is asyncio.gather() vs asyncio.create_task()?",
    category: "Async Programming",
    content: {
      question: "What is asyncio.gather() vs asyncio.create_task()?",
      answer: "pythonimport asyncio\n\n# asyncio.gather() - Wait for multiple coroutines\n@app.get(\"/gather-example\")\nasync def gather_example():\n    # All tasks execute concurrently\n    results = await asyncio.gather(\n        fetch_user(1),\n        fetch_posts(1),\n        fetch_comments(1)\n    )\n    user, posts, comments = results\n    return {\"user\": user, \"posts\": posts, \"comments\": comments}\n\n# With return_exceptions=True\n@app.get(\"/gather-safe\")\nasync def gather_safe():\n    results = await asyncio.gather(\n        fetch_user(1),\n        fetch_posts(1),\n        failing_operation(),\n        return_exceptions=True  # Don't stop on error\n    )\n    # Results may contain exceptions\n    return results\n\n# asyncio.create_task() - Fire and forget or manage manually\n@app.post(\"/create-task\")\nasync def create_task_example():\n    # Start task but don't wait\n    task1 = asyncio.create_task(send_email(\"user@example.com\"))\n    task2 = asyncio.create_task(update_analytics())\n    \n    # Do other work\n    user = await save_user_to_db()\n    \n    # Wait for tasks if needed\n    await task1\n    await task2\n    \n    return {\"user\": user}\n\n# Task management\n@app.get(\"/manage-tasks\")\nasync def manage_tasks():\n    # Create tasks\n    task1 = asyncio.create_task(long_operation())\n    task2 = asyncio.create_task(another_operation())\n    \n    # Cancel if needed\n    if some_condition:\n        task1.cancel()\n    \n    # Wait with timeout\n    try:\n        result = await asyncio.wait_for(task2, timeout=5.0)\n    except asyncio.TimeoutError:\n        task2.cancel()\n        return {\"error\": \"Operation timeout\"}\n    \n    return {\"result\": result}\n\n# Real-world example: API aggregation\n@app.get(\"/dashboard\")\nasync def get_dashboard():\n    # Fetch from multiple sources concurrently\n    weather, news, stocks = await asyncio.gather(\n        fetch_weather_api(),\n        fetch_news_api(),\n        fetch_stocks_api(),\n        return_exceptions=True\n    )\n    \n    return {\n        \"weather\": weather if not isinstance(weather, Exception) else None,\n        \"news\": news if not isinstance(news, Exception) else None,\n        \"stocks\": stocks if not isinstance(stocks, Exception) else None\n    }",
      code: "import asyncio\n\n# asyncio.gather() - Wait for multiple coroutines\n@app.get(\"/gather-example\")\nasync def gather_example():\n    # All tasks execute concurrently\n    results = await asyncio.gather(\n        fetch_user(1),\n        fetch_posts(1),\n        fetch_comments(1)\n    )\n    user, posts, comments = results\n    return {\"user\": user, \"posts\": posts, \"comments\": comments}\n\n# With return_exceptions=True\n@app.get(\"/gather-safe\")\nasync def gather_safe():\n    results = await asyncio.gather(\n        fetch_user(1),\n        fetch_posts(1),\n        failing_operation(),\n        return_exceptions=True  # Don't stop on error\n    )\n    # Results may contain exceptions\n    return results\n\n# asyncio.create_task() - Fire and forget or manage manually\n@app.post(\"/create-task\")\nasync def create_task_example():\n    # Start task but don't wait\n    task1 = asyncio.create_task(send_email(\"user@example.com\"))\n    task2 = asyncio.create_task(update_analytics())\n    \n    # Do other work\n    user = await save_user_to_db()\n    \n    # Wait for tasks if needed\n    await task1\n    await task2\n    \n    return {\"user\": user}\n\n# Task management\n@app.get(\"/manage-tasks\")\nasync def manage_tasks():\n    # Create tasks\n    task1 = asyncio.create_task(long_operation())\n    task2 = asyncio.create_task(another_operation())\n    \n    # Cancel if needed\n    if some_condition:\n        task1.cancel()\n    \n    # Wait with timeout\n    try:\n        result = await asyncio.wait_for(task2, timeout=5.0)\n    except asyncio.TimeoutError:\n        task2.cancel()\n        return {\"error\": \"Operation timeout\"}\n    \n    return {\"result\": result}\n\n# Real-world example: API aggregation\n@app.get(\"/dashboard\")\nasync def get_dashboard():\n    # Fetch from multiple sources concurrently\n    weather, news, stocks = await asyncio.gather(\n        fetch_weather_api(),\n        fetch_news_api(),\n        fetch_stocks_api(),\n        return_exceptions=True\n    )\n    \n    return {\n        \"weather\": weather if not isinstance(weather, Exception) else None,\n        \"news\": news if not isinstance(news, Exception) else None,\n        \"stocks\": stocks if not isinstance(stocks, Exception) else None\n    }",
      explanation: "asyncio.gather():\nPurpose: Multiple coroutines-ah parallel-aa run pannunga, ellaam complete aanaa results kudukum\nAdvantages:\n\nClean syntax\nAll results oru tuple-la\nOrder preserved (request order-layae results varum)\n\nUse when:\n\nAll tasks complete aaga wait pannanum\nResults ellaam venumaa irukum\nSequential dependencies illa\n\nOptions:\n\nreturn_exceptions=True: Oru task fail aanaalum continue pannum\nWithout it: First error-la stop aagidum\n\nasyncio.create_task():\nPurpose: Task-ah background-la start pannunga, immediate-aa control return aagidum\nAdvantages:\n\nFine control over tasks\nCancel pannalam\nProgress track pannalam\n\nUse when:\n\nBackground operations (fire & forget)\nTask cancel panna venumaa irukum\nTimeout handle pannanum\nSelective waiting\n\nKey Differences:\nFeaturegather()create_task()StartAll at onceIndividual controlWaitAutomaticManual (await)ResultsTupleIndividualCancelAll or noneIndividualErrorStops or continuesHandle per task\nPerformance Comparison:\npython# Sequential - 6 seconds\nresult1 = await task1()  # 2s\nresult2 = await task2()  # 2s\nresult3 = await task3()  # 2s\n\n# Concurrent with gather - 2 seconds\nresults = await asyncio.gather(task1(), task2(), task3())\n\n# With create_task - 2 seconds + control\nt1 = asyncio.create_task(task1())\nt2 = asyncio.create_task(task2())\nt3 = asyncio.create_task(task3())\nresults = await asyncio.gather(t1, t2, t3)\nReal Use Cases:\ngather():\n\nDashboard data aggregation\nMultiple database queries\nParallel API calls\nBatch operations\n\ncreate_task():\n\nBackground email sending\nAsync job processing\nTask timeout handling\nProgressive updates"
    }
  },
  {
    id: 48,
    title: "How do you handle blocking operations in async code?",
    category: "Async Programming",
    content: {
      question: "How do you handle blocking operations in async code?",
      answer: "pythonimport asyncio\nfrom concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor\n\n# Problem: Blocking operation in async code\n@app.get(\"/bad-example\")\nasync def bad_example():\n    # This blocks the entire event loop!\n    result = heavy_cpu_calculation()  # 10 seconds\n    return result\n\n# Solution 1: run_in_executor with ThreadPool (for I/O-bound)\n@app.get(\"/solution-thread\")\nasync def solution_thread():\n    loop = asyncio.get_event_loop()\n    with ThreadPoolExecutor() as pool:\n        result = await loop.run_in_executor(\n            pool,\n            blocking_io_operation  # File read, legacy library call\n        )\n    return result\n\n# Solution 2: run_in_executor with ProcessPool (for CPU-bound)\n@app.get(\"/solution-process\")\nasync def solution_process():\n    loop = asyncio.get_event_loop()\n    with ProcessPoolExecutor() as pool:\n        result = await loop.run_in_executor(\n            pool,\n            heavy_cpu_calculation  # Image processing, ML inference\n        )\n    return result\n\n# Solution 3: asyncio.to_thread (Python 3.9+)\n@app.get(\"/solution-to-thread\")\nasync def solution_to_thread():\n    result = await asyncio.to_thread(blocking_function)\n    return result\n\n# Real example: Image processing\nfrom PIL import Image\n\ndef process_image_sync(image_path):\n    # CPU-intensive\n    img = Image.open(image_path)\n    img = img.resize((800, 600))\n    img.save(\"output.jpg\")\n    return \"processed\"\n\n@app.post(\"/upload-image\")\nasync def upload_image(file: UploadFile):\n    # Save file\n    with open(f\"temp_{file.filename}\", \"wb\") as f:\n        f.write(await file.read())\n    \n    # Process in separate process\n    loop = asyncio.get_event_loop()\n    with ProcessPoolExecutor() as pool:\n        result = await loop.run_in_executor(\n            pool,\n            process_image_sync,\n            f\"temp_{file.filename}\"\n        )\n    \n    return {\"status\": result}\n\n# Solution 4: Async library alternatives\n# Instead of: requests (blocking)\nimport httpx  # async HTTP\n\n# Instead of: pymongo (blocking)\nfrom motor.motor_asyncio import AsyncIOMotorClient  # async MongoDB\n\n# Instead of: psycopg2 (blocking)\nimport asyncpg  # async PostgreSQL\n\n@app.get(\"/async-http\")\nasync def async_http():\n    async with httpx.AsyncClient() as client:\n        response = await client.get(\"https://api.example.com\")\n    return response.json()\n\n# Solution 5: Queue-based processing\nfrom fastapi import BackgroundTasks\n\n@app.post(\"/heavy-task\")\nasync def heavy_task(data: dict, background_tasks: BackgroundTasks):\n    # Return immediately\n    background_tasks.add_task(process_heavy_task, data)\n    return {\"status\": \"processing\"}\n\nasync def process_heavy_task(data):\n    # This runs in background\n    loop = asyncio.get_event_loop()\n    with ProcessPoolExecutor() as pool:\n        result = await loop.run_in_executor(pool, cpu_intensive_work, data)\n    # Save result to database",
      code: "import asyncio\nfrom concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor\n\n# Problem: Blocking operation in async code\n@app.get(\"/bad-example\")\nasync def bad_example():\n    # This blocks the entire event loop!\n    result = heavy_cpu_calculation()  # 10 seconds\n    return result\n\n# Solution 1: run_in_executor with ThreadPool (for I/O-bound)\n@app.get(\"/solution-thread\")\nasync def solution_thread():\n    loop = asyncio.get_event_loop()\n    with ThreadPoolExecutor() as pool:\n        result = await loop.run_in_executor(\n            pool,\n            blocking_io_operation  # File read, legacy library call\n        )\n    return result\n\n# Solution 2: run_in_executor with ProcessPool (for CPU-bound)\n@app.get(\"/solution-process\")\nasync def solution_process():\n    loop = asyncio.get_event_loop()\n    with ProcessPoolExecutor() as pool:\n        result = await loop.run_in_executor(\n            pool,\n            heavy_cpu_calculation  # Image processing, ML inference\n        )\n    return result\n\n# Solution 3: asyncio.to_thread (Python 3.9+)\n@app.get(\"/solution-to-thread\")\nasync def solution_to_thread():\n    result = await asyncio.to_thread(blocking_function)\n    return result\n\n# Real example: Image processing\nfrom PIL import Image\n\ndef process_image_sync(image_path):\n    # CPU-intensive\n    img = Image.open(image_path)\n    img = img.resize((800, 600))\n    img.save(\"output.jpg\")\n    return \"processed\"\n\n@app.post(\"/upload-image\")\nasync def upload_image(file: UploadFile):\n    # Save file\n    with open(f\"temp_{file.filename}\", \"wb\") as f:\n        f.write(await file.read())\n    \n    # Process in separate process\n    loop = asyncio.get_event_loop()\n    with ProcessPoolExecutor() as pool:\n        result = await loop.run_in_executor(\n            pool,\n            process_image_sync,\n            f\"temp_{file.filename}\"\n        )\n    \n    return {\"status\": result}\n\n# Solution 4: Async library alternatives\n# Instead of: requests (blocking)\nimport httpx  # async HTTP\n\n# Instead of: pymongo (blocking)\nfrom motor.motor_asyncio import AsyncIOMotorClient  # async MongoDB\n\n# Instead of: psycopg2 (blocking)\nimport asyncpg  # async PostgreSQL\n\n@app.get(\"/async-http\")\nasync def async_http():\n    async with httpx.AsyncClient() as client:\n        response = await client.get(\"https://api.example.com\")\n    return response.json()\n\n# Solution 5: Queue-based processing\nfrom fastapi import BackgroundTasks\n\n@app.post(\"/heavy-task\")\nasync def heavy_task(data: dict, background_tasks: BackgroundTasks):\n    # Return immediately\n    background_tasks.add_task(process_heavy_task, data)\n    return {\"status\": \"processing\"}\n\nasync def process_heavy_task(data):\n    # This runs in background\n    loop = asyncio.get_event_loop()\n    with ProcessPoolExecutor() as pool:\n        result = await loop.run_in_executor(pool, cpu_intensive_work, data)\n    # Save result to database",
      explanation: "Problem:\nAsync code-la blocking operations use pannina entire event loop block aagidum. Other requests handle panna mudiyaadhu.\nExample:\npython# Bad - blocks everything\nasync def bad():\n    time.sleep(10)  # 10 seconds block!\n\n# Good - releases control\nasync def good():\n    await asyncio.sleep(10)  # Other tasks run pannalam\n```\n\n**Solutions:**\n\n**1. ThreadPoolExecutor (I/O-bound):**\n- File operations\n- Legacy sync libraries\n- Database (sync drivers)\n- Network calls (sync)\n\n**When to use:** Blocking I/O, waiting for resources\n\n**2. ProcessPoolExecutor (CPU-bound):**\n- Heavy calculations\n- Image/video processing\n- ML model inference\n- Data processing\n\n**When to use:** CPU-intensive tasks, parallel computation\n\n**3. asyncio.to_thread:**\n- Simple wrapper\n- Python 3.9+\n- For simple blocking calls\n\n**4. Async Libraries:**\n- Best solution: Native async support\n- `httpx` instead of `requests`\n- `asyncpg` instead of `psycopg2`\n- `motor` instead of `pymongo`\n\n**5. Background Tasks:**\n- For truly heavy operations\n- Celery for production\n- User doesn't wait\n\n**Thread vs Process:**\n\n**ThreadPoolExecutor:**\n- \u2705 Lighter weight\n- \u2705 Shared memory\n- \u274c GIL limitation (Python)\n- Use for: I/O-bound\n\n**ProcessPoolExecutor:**\n- \u2705 True parallelism\n- \u2705 No GIL limitation\n- \u274c Heavier (memory overhead)\n- \u274c No shared memory\n- Use for: CPU-bound\n\n**Best Practices:**\n- Identify blocking operations\n- Profile code (where is blocking?)\n- Use appropriate executor\n- Limit executor pool size\n- Prefer async libraries\n- Monitor performance\n\n**Performance Impact:**\n```\nBlocking in async: 1 request/sec\nThread pool: 10-50 requests/sec\nProcess pool: CPU cores * efficiency\nFull async: 1000+ requests/sec\n\nQ49-60: Quick Async Questions"
    }
  },
  {
    id: 49,
    title: "What is the difference between await and normal function call?",
    category: "Async Programming",
    content: {
      question: "What is the difference between await and normal function call?",
    }
  },
  {
    id: 50,
    title: "Can you call sync function from async function?",
    category: "Async Programming",
    content: {
      question: "Can you call sync function from async function?",
    }
  },
  {
    id: 51,
    title: "Can you call async function from sync function?",
    category: "Async Programming",
    content: {
      question: "Can you call async function from sync function?",
    }
  },
  {
    id: 52,
    title: "What is asyncio.sleep() vs time.sleep()?",
    category: "Async Programming",
    content: {
      question: "What is asyncio.sleep() vs time.sleep()?",
    }
  },
  {
    id: 53,
    title: "How do you handle exceptions in async code?",
    category: "Async Programming",
    content: {
      question: "How do you handle exceptions in async code?",
    }
  },
  {
    id: 54,
    title: "What is async context manager?",
    category: "Async Programming",
    content: {
      question: "What is async context manager?",
    }
  },
  {
    id: 55,
    title: "How do you implement async generator?",
    category: "Async Programming",
    content: {
      question: "How do you implement async generator?",
    }
  },
  {
    id: 56,
    title: "What is asyncio.wait() vs asyncio.gather()?",
    category: "Async Programming",
    content: {
      question: "What is asyncio.wait() vs asyncio.gather()?",
    }
  },
  {
    id: 57,
    title: "How do you implement async locks?",
    category: "Async Programming",
    content: {
      question: "How do you implement async locks?",
    }
  },
  {
    id: 58,
    title: "What is uvloop and should you use it?",
    category: "Async Programming",
    content: {
      question: "What is uvloop and should you use it?",
    }
  },
  {
    id: 59,
    title: "How do you debug async code?",
    category: "Async Programming",
    content: {
      question: "How do you debug async code?",
    }
  },
  {
    id: 60,
    title: "What are common async mistakes?",
    category: "Async Programming",
    content: {
      question: "What are common async mistakes?",
    }
  },
  {
    id: 61,
    title: "What is SQLAlchemy Core vs ORM?",
    category: "Database Advanced",
    content: {
      question: "What is SQLAlchemy Core vs ORM?",
      answer: "python# SQLAlchemy Core (SQL-like)\nfrom sqlalchemy import select, insert, update, delete\n\n# Insert\nstmt = insert(users_table).values(name=\"John\", email=\"john@example.com\")\nconn.execute(stmt)\n\n# Select\nstmt = select(users_table).where(users_table.c.id == 1)\nresult = conn.execute(stmt).fetchone()\n\n# SQLAlchemy ORM (Object-oriented)\nfrom sqlalchemy.orm import Session\n\n# Insert\nuser = User(name=\"John\", email=\"john@example.com\")\ndb.add(user)\ndb.commit()\n\n# Select\nuser = db.query(User).filter(User.id == 1).first()\n\n# Core: Complex queries, raw SQL control\nstmt = select(\n    User.id,\n    func.count(Post.id).label('post_count')\n).select_from(\n    User\n).join(\n    Post\n).group_by(User.id)\n\n# ORM: Relationships, easier\nuser = db.query(User).options(joinedload(User.posts)).first()\nposts = user.posts  # Automatic relationship loading",
      code: "# SQLAlchemy Core (SQL-like)\nfrom sqlalchemy import select, insert, update, delete\n\n# Insert\nstmt = insert(users_table).values(name=\"John\", email=\"john@example.com\")\nconn.execute(stmt)\n\n# Select\nstmt = select(users_table).where(users_table.c.id == 1)\nresult = conn.execute(stmt).fetchone()\n\n# SQLAlchemy ORM (Object-oriented)\nfrom sqlalchemy.orm import Session\n\n# Insert\nuser = User(name=\"John\", email=\"john@example.com\")\ndb.add(user)\ndb.commit()\n\n# Select\nuser = db.query(User).filter(User.id == 1).first()\n\n# Core: Complex queries, raw SQL control\nstmt = select(\n    User.id,\n    func.count(Post.id).label('post_count')\n).select_from(\n    User\n).join(\n    Post\n).group_by(User.id)\n\n# ORM: Relationships, easier\nuser = db.query(User).options(joinedload(User.posts)).first()\nposts = user.posts  # Automatic relationship loading",
      explanation: "SQLAlchemy Core:\nAdvantages:\n\nSQL-ku romba close\nPerformance optimized\nFine control over queries\nComplex queries easy\nLightweight\n\nDisadvantages:\n\nMore code\nManual mapping\nNo relationships\n\nUse when:\n\nComplex analytical queries\nPerformance critical\nBulk operations\nRaw SQL familiar\n\nSQLAlchemy ORM:\nAdvantages:\n\nObject-oriented\nRelationships automatic\nLess code\nPythonic\nData validation\n\nDisadvantages:\n\nSlight overhead\nLearning curve\nComplex queries difficult sometimes\n\nUse when:\n\nCRUD operations\nRelationships important\nRapid development\nData modeling\n\nWhich to choose?\n\nMost apps: ORM (95% cases)\nAnalytics/Reports: Core\nHybrid: Both together possible"
    }
  },
  {
    id: 62,
    title: "How do you handle database migrations with Alembic?",
    category: "Database Advanced",
    content: {
      question: "How do you handle database migrations with Alembic?",
      answer: "bash# Install Alembic\npip install alembic\n\n# Initialize\nalembic init alembic\n\n# Create migration\nalembic revision --autogenerate -m \"Add users table\"\n\n# Apply migration\nalembic upgrade head\n\n# Rollback\nalembic downgrade -1\n\n# Check current version\nalembic current\n\n# View history\nalembic history\npython# alembic/env.py configuration\nfrom models import Base\n\ntarget_metadata = Base.metadata\n\n# Migration file example\ndef upgrade():\n    op.create_table(\n        'users',\n        sa.Column('id', sa.Integer(), primary_key=True),\n        sa.Column('email', sa.String(100), nullable=False),\n        sa.Column('created_at', sa.DateTime(), nullable=False)\n    )\n    op.create_index('idx_email', 'users', ['email'])\n\ndef downgrade():\n    op.drop_index('idx_email', 'users')\n    op.drop_table('users')\n\n# Add column migration\ndef upgrade():\n    op.add_column('users', sa.Column('phone', sa.String(20)))\n\n# Rename column\ndef upgrade():\n    op.alter_column('users', 'name', new_column_name='full_name')\n\n# Data migration\ndef upgrade():\n    conn = op.get_bind()\n    conn.execute(\"UPDATE users SET status='active' WHERE status IS NULL\")",
      code: "# alembic/env.py configuration\nfrom models import Base\n\ntarget_metadata = Base.metadata\n\n# Migration file example\ndef upgrade():\n    op.create_table(\n        'users',\n        sa.Column('id', sa.Integer(), primary_key=True),\n        sa.Column('email', sa.String(100), nullable=False),\n        sa.Column('created_at', sa.DateTime(), nullable=False)\n    )\n    op.create_index('idx_email', 'users', ['email'])\n\ndef downgrade():\n    op.drop_index('idx_email', 'users')\n    op.drop_table('users')\n\n# Add column migration\ndef upgrade():\n    op.add_column('users', sa.Column('phone', sa.String(20)))\n\n# Rename column\ndef upgrade():\n    op.alter_column('users', 'name', new_column_name='full_name')\n\n# Data migration\ndef upgrade():\n    conn = op.get_bind()\n    conn.execute(\"UPDATE users SET status='active' WHERE status IS NULL\")",
      explanation: "Alembic: Database schema changes-ah version control panradhu. Git mari, but database-ku.\nKey Commands:\ninit: Project setup\nrevision --autogenerate:\n\nModels pathi changes detect pannum\nMigration file auto-generate pannum\nManual-aa verify pannanum (100% accurate illa)\n\nupgrade head:\n\nLatest migration apply pannum\nProduction deploy panna run pannunga\n\ndowngrade:\n\nPrevious version-ku rollback\nMistakes fix panna useful\n\nMigration File Structure:\npythonrevision = '1234abc'  # Unique ID\ndown_revision = '5678def'  # Parent migration\nbranch_labels = None\ndepends_on = None\n\ndef upgrade():\n    # Forward changes\n    pass\n\ndef downgrade():\n    # Reverse changes\n    pass\nBest Practices:\n\nReview auto-generated:\n\nAlembic miss pannalam (renames, data changes)\nManual-aa verify pannunga\n\n\nOne change per migration:\n\nEasy to track\nEasy to rollback\n\n\nTest migrations:\n\nUpgrade & downgrade test pannunga\nData loss check pannunga\n\n\nBackup before migration:\n\nProduction-la mandatory\nRollback fast-aa pannalam\n\n\nData migrations separate:\n\nSchema changes & data changes separate file-la\n\n\n\nCommon Issues:\nProblem: Auto-detect failure\nSolution: Manual migration ezhudhunga\nProblem: Production data loss\nSolution: Write safe migrations\npython# Bad - drops column with data\nop.drop_column('users', 'old_field')\n\n# Good - multi-step migration\n# 1. Add new column\n# 2. Copy data\n# 3. Drop old column (next release)\nDeployment Workflow:\n\nCreate migration locally\nTest on staging\nReview migration file\nBackup production database\nRun migration\nVerify data integrity"
    }
  },
  {
    id: 63,
    title: "How do you implement soft delete?",
    category: "Database Advanced",
    content: {
      question: "How do you implement soft delete?",
      answer: "pythonfrom sqlalchemy import Column, Integer, String, Boolean, DateTime\nfrom datetime import datetime\n\n# Model with soft delete\nclass User(Base):\n    __tablename__ = \"users\"\n    \n    id = Column(Integer, primary_key=True)\n    name = Column(String)\n    email = Column(String)\n    is_deleted = Column(Boolean, default=False)\n    deleted_at = Column(DateTime, nullable=True)\n\n# Soft delete function\ndef soft_delete(db: Session, user_id: int):\n    user = db.query(User).filter(User.id == user_id).first()\n    user.is_deleted = True\n    user.deleted_at = datetime.now()\n    db.commit()\n\n# Query only active records\n@app.get(\"/users\")\ndef get_users(db: Session = Depends(get_db)):\n    users = db.query(User).filter(User.is_deleted == False).all()\n    return users\n\n# Query including deleted\n@app.get(\"/users/all\")\ndef get_all_users(include_deleted: bool = False, db: Session = Depends(get_db)):\n    query = db.query(User)\n    if not include_deleted:\n        query = query.filter(User.is_deleted == False)\n    return query.all()\n\n# Restore deleted user\n@app.post(\"/users/{user_id}/restore\")\ndef restore_user(user_id: int, db: Session = Depends(get_db)):\n    user = db.query(User).filter(User.id == user_id).first()\n    user.is_deleted = False\n    user.deleted_at = None\n    db.commit()\n    return user\n\n# Hard delete (permanent)\n@app.delete(\"/users/{user_id}/permanent\")\ndef permanent_delete(user_id: int, db: Session = Depends(get_db)):\n    user = db.query(User).filter(User.id == user_id).first()\n    db.delete(user)\n    db.commit()\n    return {\"message\": \"Permanently deleted\"}\n\n# Global query filter (advanced)\nfrom sqlalchemy.orm import Query\n\nclass SoftDeleteQuery(Query):\n    def __new__(cls, *args, **kwargs):\n        if args and hasattr(args[0], '__mapper__'):\n            if hasattr(args[0].__mapper__.class_, 'is_deleted'):\n                return Query(*args, **kwargs).filter_by(is_deleted=False)\n        return Query(*args, **kwargs)\n\n# Use in session\nSession = sessionmaker(bind=engine, query_cls=SoftDeleteQuery)\n\n# Automatically exclude deleted\nusers = db.query(User).all()  # Only non-deleted",
      code: "from sqlalchemy import Column, Integer, String, Boolean, DateTime\nfrom datetime import datetime\n\n# Model with soft delete\nclass User(Base):\n    __tablename__ = \"users\"\n    \n    id = Column(Integer, primary_key=True)\n    name = Column(String)\n    email = Column(String)\n    is_deleted = Column(Boolean, default=False)\n    deleted_at = Column(DateTime, nullable=True)\n\n# Soft delete function\ndef soft_delete(db: Session, user_id: int):\n    user = db.query(User).filter(User.id == user_id).first()\n    user.is_deleted = True\n    user.deleted_at = datetime.now()\n    db.commit()\n\n# Query only active records\n@app.get(\"/users\")\ndef get_users(db: Session = Depends(get_db)):\n    users = db.query(User).filter(User.is_deleted == False).all()\n    return users\n\n# Query including deleted\n@app.get(\"/users/all\")\ndef get_all_users(include_deleted: bool = False, db: Session = Depends(get_db)):\n    query = db.query(User)\n    if not include_deleted:\n        query = query.filter(User.is_deleted == False)\n    return query.all()\n\n# Restore deleted user\n@app.post(\"/users/{user_id}/restore\")\ndef restore_user(user_id: int, db: Session = Depends(get_db)):\n    user = db.query(User).filter(User.id == user_id).first()\n    user.is_deleted = False\n    user.deleted_at = None\n    db.commit()\n    return user\n\n# Hard delete (permanent)\n@app.delete(\"/users/{user_id}/permanent\")\ndef permanent_delete(user_id: int, db: Session = Depends(get_db)):\n    user = db.query(User).filter(User.id == user_id).first()\n    db.delete(user)\n    db.commit()\n    return {\"message\": \"Permanently deleted\"}\n\n# Global query filter (advanced)\nfrom sqlalchemy.orm import Query\n\nclass SoftDeleteQuery(Query):\n    def __new__(cls, *args, **kwargs):\n        if args and hasattr(args[0], '__mapper__'):\n            if hasattr(args[0].__mapper__.class_, 'is_deleted'):\n                return Query(*args, **kwargs).filter_by(is_deleted=False)\n        return Query(*args, **kwargs)\n\n# Use in session\nSession = sessionmaker(bind=engine, query_cls=SoftDeleteQuery)\n\n# Automatically exclude deleted\nusers = db.query(User).all()  # Only non-deleted",
      explanation: "Soft Delete: Database-la irundhu delete panna badil, flag set panradhu. Data permanently delete aagaadhu.\nWhy Soft Delete?\nAdvantages:\n\nData recovery possible\nAudit trail maintain pannalam\nRelated data preserve aagidum\nLegal/compliance requirements\nUndo functionality\nHistorical analysis\n\nDisadvantages:\n\nStorage space jasthi\nQueries complex (filter always)\nPerformance impact (index size)\nUnique constraints issues\n\nImplementation Patterns:\n1. Boolean Flag:\npythonis_deleted = Column(Boolean, default=False)\n\nSimple\nCommon approach\n\n2. Timestamp:\npythondeleted_at = Column(DateTime, nullable=True)\n\nWhen deleted nu theriyum\nNULL = active, timestamp = deleted\n\n3. Both:\npythonis_deleted = Column(Boolean, default=False)\ndeleted_at = Column(DateTime, nullable=True)\n\nBest practice\nFast queries (boolean) + audit info (timestamp)\n\n4. Deleted By:\npythondeleted_by = Column(Integer, ForeignKey('users.id'))\n\nWho deleted nu track pannalam\n\nQuerying Best Practices:\nOption 1: Manual filter (every query)\npythondb.query(User).filter(User.is_deleted == False)\n\u274c Repetitive, error-prone\nOption 2: Helper functions\npythondef get_active_users(db):\n    return db.query(User).filter(User.is_deleted == False)\n\u2705 Reusable, but manual\nOption 3: Custom Query class\npythonclass SoftDeleteQuery(Query):\n    # Automatic filter\n\u2705 Automatic, clean\nOption 4: SQLAlchemy Events\npython@event.listens_for(Session, 'before_flush')\ndef receive_before_flush(session, flush_context, instances):\n    # Auto-filter logic\n\u2705 Most automatic\nUnique Constraints Issue:\npython# Problem: Email must be unique, but deleted users also have emails\nemail = Column(String, unique=True)\n\n# Solution 1: Partial index (PostgreSQL)\nIndex('idx_email_unique', 'email', unique=True, \n      postgresql_where=(is_deleted == False))\n\n# Solution 2: Include ID in unique constraint\nUniqueConstraint('email', 'is_deleted')\n\n# Solution 3: Append ID to deleted emails\n# When deleting:\nuser.email = f\"{user.email}_deleted_{user.id}\"\nWhen to use Soft Delete:\n\n\u2705 E-commerce (order history)\n\u2705 User accounts (recovery)\n\u2705 Financial data (audit)\n\u2705 Content management\n\u274c Log data (use archiving)\n\u274c Temporary data\n\u274c High-volume data (performance)\n\n\nQ64-75: Quick Database Questions"
    }
  },
  {
    id: 64,
    title: "What is N+1 query problem?",
    category: "Database Advanced",
    content: {
      question: "What is N+1 query problem?",
    }
  },
  {
    id: 65,
    title: "How do you handle database connection pool exhaustion?",
    category: "Database Advanced",
    content: {
      question: "How do you handle database connection pool exhaustion?",
    }
  },
  {
    id: 66,
    title: "What is the difference between session.add() and session.merge()?",
    category: "Database Advanced",
    content: {
      question: "What is the difference between session.add() and session.merge()?",
    }
  },
  {
    id: 67,
    title: "How do you implement database sharding?",
    category: "Database Advanced",
    content: {
      question: "How do you implement database sharding?",
    }
  },
  {
    id: 68,
    title: "What is optimistic locking vs pessimistic locking?",
    category: "Database Advanced",
    content: {
      question: "What is optimistic locking vs pessimistic locking?",
    }
  },
  {
    id: 69,
    title: "How do you handle database transactions across multiple tables?",
    category: "Database Advanced",
    content: {
      question: "How do you handle database transactions across multiple tables?",
    }
  },
  {
    id: 70,
    title: "What is lazy='dynamic' in relationships?",
    category: "Database Advanced",
    content: {
      question: "What is lazy='dynamic' in relationships?",
    }
  },
  {
    id: 71,
    title: "How do you implement full-text search in database?",
    category: "Database Advanced",
    content: {
      question: "How do you implement full-text search in database?",
    }
  },
  {
    id: 72,
    title: "What is the difference between flush() and commit()?",
    category: "Database Advanced",
    content: {
      question: "What is the difference between flush() and commit()?",
    }
  },
  {
    id: 73,
    title: "How do you implement audit logging for database changes?",
    category: "Database Advanced",
    content: {
      question: "How do you implement audit logging for database changes?",
    }
  },
  {
    id: 74,
    title: "What is database connection leak and how to prevent?",
    category: "Database Advanced",
    content: {
      question: "What is database connection leak and how to prevent?",
    }
  },
  {
    id: 75,
    title: "How do you implement read replicas?",
    category: "Database Advanced",
    content: {
      question: "How do you implement read replicas?",
    }
  },
  {
    id: 76,
    title: "How do you implement JWT refresh tokens?",
    category: "Authentication & Security",
    content: {
      question: "How do you implement JWT refresh tokens?",
      answer: "pythonfrom datetime import datetime, timedelta\nfrom jose import jwt\n\nSECRET_KEY = \"your-secret-key\"\nREFRESH_SECRET_KEY = \"your-refresh-secret\"\nACCESS_TOKEN_EXPIRE = 15  # 15 minutes\nREFRESH_TOKEN_EXPIRE = 7  # 7 days\n\ndef create_tokens(user_id: int):\n    # Access token - short lived\n    access_payload = {\n        \"sub\": str(user_id),\n        \"exp\": datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE),\n        \"type\": \"access\"\n    }\n    access_token = jwt.encode(access_payload, SECRET_KEY, algorithm=\"HS256\")\n    \n    # Refresh token - long lived\n    refresh_payload = {\n        \"sub\": str(user_id),\n        \"exp\": datetime.utcnow() + timedelta(days=REFRESH_TOKEN_EXPIRE),\n        \"type\": \"refresh\"\n    }\n    refresh_token = jwt.encode(refresh_payload, REFRESH_SECRET_KEY, algorithm=\"HS256\")\n    \n    return {\n        \"access_token\": access_token,\n        \"refresh_token\": refresh_token,\n        \"token_type\": \"bearer\"\n    }\n\n@app.post(\"/login\")\ndef login(credentials: LoginRequest, db: Session = Depends(get_db)):\n    user = authenticate_user(credentials.username, credentials.password)\n    if not user:\n        raise HTTPException(401, \"Invalid credentials\")\n    \n    tokens = create_tokens(user.id)\n    \n    # Store refresh token in database\n    refresh_token_record = RefreshToken(\n        user_id=user.id,\n        token=tokens[\"refresh_token\"],\n        expires_at=datetime.utcnow() + timedelta(days=REFRESH_TOKEN_EXPIRE)\n    )\n    db.add(refresh_token_record)\n    db.commit()\n    \n    return tokens\n\n@app.post(\"/refresh\")\ndef refresh_access_token(refresh_token: str, db: Session = Depends(get_db)):\n    try:\n        # Verify refresh token\n        payload = jwt.decode(refresh_token, REFRESH_SECRET_KEY, algorithms=[\"HS256\"])\n        \n        if payload.get(\"type\") != \"refresh\":\n            raise HTTPException(401, \"Invalid token type\")\n        \n        user_id = int(payload.get(\"sub\"))\n        \n        # Check if token exists in database\n        token_record = db.query(RefreshToken).filter(\n            RefreshToken.token == refresh_token,\n            RefreshToken.user_id == user_id,\n            RefreshToken.expires_at > datetime.utcnow(),\n            RefreshToken.revoked == False\n        ).first()\n        \n        if not token_record:\n            raise HTTPException(401, \"Invalid or revoked token\")\n        \n        # Generate new access token\n        access_payload = {\n            \"sub\": str(user_id),\n            \"exp\": datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE),\n            \"type\": \"access\"\n        }\n        new_access_token = jwt.encode(access_payload, SECRET_KEY, algorithm=\"HS256\")\n        \n        return {\n            \"access_token\": new_access_token,\n            \"token_type\": \"bearer\"\n        }\n        \n    except jwt.JWTError:\n        raise HTTPException(401, \"Invalid token\")\n\n@app.post(\"/logout\")\ndef logout(refresh_token: str, db: Session = Depends(get_db)):\n    # Revoke refresh token\n    token_record = db.query(RefreshToken).filter(\n        RefreshToken.token == refresh_token\n    ).first()\n    \n    if token_record:\n        token_record.revoked = True\n        db.commit()\n    \n    return {\"message\": \"Logged out successfully\"}\n\n# Cleanup expired tokens (run periodically)\n@app.post(\"/admin/cleanup-tokens\")\ndef cleanup_expired_tokens(db: Session = Depends(get_db)):\n    db.query(RefreshToken).filter(\n        RefreshToken.expires_at < datetime.utcnow()\n    ).delete()\n    db.commit()\n    return {\"message\": \"Cleanup completed\"}\n\n\n**",
      code: "from datetime import datetime, timedelta\nfrom jose import jwt\n\nSECRET_KEY = \"your-secret-key\"\nREFRESH_SECRET_KEY = \"your-refresh-secret\"\nACCESS_TOKEN_EXPIRE = 15  # 15 minutes\nREFRESH_TOKEN_EXPIRE = 7  # 7 days\n\ndef create_tokens(user_id: int):\n    # Access token - short lived\n    access_payload = {\n        \"sub\": str(user_id),\n        \"exp\": datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE),\n        \"type\": \"access\"\n    }\n    access_token = jwt.encode(access_payload, SECRET_KEY, algorithm=\"HS256\")\n    \n    # Refresh token - long lived\n    refresh_payload = {\n        \"sub\": str(user_id),\n        \"exp\": datetime.utcnow() + timedelta(days=REFRESH_TOKEN_EXPIRE),\n        \"type\": \"refresh\"\n    }\n    refresh_token = jwt.encode(refresh_payload, REFRESH_SECRET_KEY, algorithm=\"HS256\")\n    \n    return {\n        \"access_token\": access_token,\n        \"refresh_token\": refresh_token,\n        \"token_type\": \"bearer\"\n    }\n\n@app.post(\"/login\")\ndef login(credentials: LoginRequest, db: Session = Depends(get_db)):\n    user = authenticate_user(credentials.username, credentials.password)\n    if not user:\n        raise HTTPException(401, \"Invalid credentials\")\n    \n    tokens = create_tokens(user.id)\n    \n    # Store refresh token in database\n    refresh_token_record = RefreshToken(\n        user_id=user.id,\n        token=tokens[\"refresh_token\"],\n        expires_at=datetime.utcnow() + timedelta(days=REFRESH_TOKEN_EXPIRE)\n    )\n    db.add(refresh_token_record)\n    db.commit()\n    \n    return tokens\n\n@app.post(\"/refresh\")\ndef refresh_access_token(refresh_token: str, db: Session = Depends(get_db)):\n    try:\n        # Verify refresh token\n        payload = jwt.decode(refresh_token, REFRESH_SECRET_KEY, algorithms=[\"HS256\"])\n        \n        if payload.get(\"type\") != \"refresh\":\n            raise HTTPException(401, \"Invalid token type\")\n        \n        user_id = int(payload.get(\"sub\"))\n        \n        # Check if token exists in database\n        token_record = db.query(RefreshToken).filter(\n            RefreshToken.token == refresh_token,\n            RefreshToken.user_id == user_id,\n            RefreshToken.expires_at > datetime.utcnow(),\n            RefreshToken.revoked == False\n        ).first()\n        \n        if not token_record:\n            raise HTTPException(401, \"Invalid or revoked token\")\n        \n        # Generate new access token\n        access_payload = {\n            \"sub\": str(user_id),\n            \"exp\": datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE),\n            \"type\": \"access\"\n        }\n        new_access_token = jwt.encode(access_payload, SECRET_KEY, algorithm=\"HS256\")\n        \n        return {\n            \"access_token\": new_access_token,\n            \"token_type\": \"bearer\"\n        }\n        \n    except jwt.JWTError:\n        raise HTTPException(401, \"Invalid token\")\n\n@app.post(\"/logout\")\ndef logout(refresh_token: str, db: Session = Depends(get_db)):\n    # Revoke refresh token\n    token_record = db.query(RefreshToken).filter(\n        RefreshToken.token == refresh_token\n    ).first()\n    \n    if token_record:\n        token_record.revoked = True\n        db.commit()\n    \n    return {\"message\": \"Logged out successfully\"}\n\n# Cleanup expired tokens (run periodically)\n@app.post(\"/admin/cleanup-tokens\")\ndef cleanup_expired_tokens(db: Session = Depends(get_db)):\n    db.query(RefreshToken).filter(\n        RefreshToken.expires_at < datetime.utcnow()\n    ).delete()\n    db.commit()\n    return {\"message\": \"Cleanup completed\"}\n```\n\n**",
      explanation: "**\n\n**Why Refresh Tokens?**\n\n**Problem with access tokens alone:**\n- Short expiry (security) \u2192 User login often (bad UX)\n- Long expiry (good UX) \u2192 Security risk\n\n**Solution: Two tokens**\n\n**Access Token:**\n- Short-lived (15-30 mins)\n- Used for API requests\n- Not stored in database\n- Lightweight\n\n**Refresh Token:**\n- Long-lived (7-30 days)\n- Used only to get new access token\n- Stored in database (can revoke)\n- Heavier security\n\n**Flow:**\n```\n1. Login \u2192 Get both tokens\n2. API request \u2192 Use access token\n3. Access expired \u2192 Use refresh token to get new access\n4. Refresh expired \u2192 Login again\nSecurity Benefits:\n\nAccess token compromised \u2192 Limited damage (expires soon)\nRefresh token compromised \u2192 Can revoke from database\nLogout \u2192 Revoke refresh token\nSuspicious activity \u2192 Revoke all user's tokens\n\nStorage:\nAccess Token:\n\nFrontend memory (variable)\nNOT localStorage (XSS risk)\n\nRefresh Token:\n\nHttpOnly cookie (best)\nSecure localStorage (if needed)\n\nBest Practices:\n\nDifferent secrets:\n\nSeparate keys for access & refresh\nCompromised access \u2260 compromised refresh\n\n\nStore refresh tokens in DB:\n\nCan revoke anytime\nTrack active sessions\nImplement \"logout all devices\"\n\n\nToken rotation:\n\nGenerate new refresh token on refresh\nInvalidate old one\nDetect token theft\n\n\nCleanup:\n\nDelete expired tokens\nPeriodic job (cron)\nKeep database clean\n\n\nRate limiting:\n\nLimit refresh endpoint\nPrevent brute force\n\n\n\nImplementation Options:\nOption 1: Database storage (Recommended)\n\n\u2705 Revocable\n\u2705 Track sessions\n\u274c Extra DB queries\n\nOption 2: JWT only (Stateless)\n\n\u2705 No database\n\u2705 Faster\n\u274c Cannot revoke\n\u274c No session tracking\n\nCommon Questions:\nQ: Where to store tokens in frontend?\nA: Access in memory, refresh in HttpOnly cookie\nQ: What if refresh token also expired?\nA: User must login again\nQ: How to implement \"Remember me\"?\nA: Longer refresh token expiry (30 days instead of 7)\nQ: Token rotation needed?\nA: Yes, for high security apps (banking)\n\nQ77-85: Quick Security Questions"
    }
  },
  {
    id: 77,
    title: "How do you prevent SQL injection in FastAPI?",
    category: "Authentication & Security",
    content: {
      question: "How do you prevent SQL injection in FastAPI?",
    }
  },
  {
    id: 78,
    title: "What is CORS and why is it important?",
    category: "Authentication & Security",
    content: {
      question: "What is CORS and why is it important?",
    }
  },
  {
    id: 79,
    title: "How do you implement role-based access control (RBAC)?",
    category: "Authentication & Security",
    content: {
      question: "How do you implement role-based access control (RBAC)?",
    }
  },
  {
    id: 80,
    title: "What is password hashing and which library to use?",
    category: "Authentication & Security",
    content: {
      question: "What is password hashing and which library to use?",
    }
  },
  {
    id: 81,
    title: "How do you implement API rate limiting per user?",
    category: "Authentication & Security",
    content: {
      question: "How do you implement API rate limiting per user?",
    }
  },
  {
    id: 82,
    title: "What is OAuth2 password flow vs authorization code flow?",
    category: "Authentication & Security",
    content: {
      question: "What is OAuth2 password flow vs authorization code flow?",
    }
  },
  {
    id: 83,
    title: "How do you secure sensitive data in environment variables?",
    category: "Authentication & Security",
    content: {
      question: "How do you secure sensitive data in environment variables?",
    }
  },
  {
    id: 84,
    title: "What is XSS and how to prevent in API?",
    category: "Authentication & Security",
    content: {
      question: "What is XSS and how to prevent in API?",
    }
  },
  {
    id: 85,
    title: "How do you implement two-factor authentication (2FA)?",
    category: "Authentication & Security",
    content: {
      question: "How do you implement two-factor authentication (2FA)?",
    }
  },
  {
    id: 86,
    title: "How do you write unit tests for FastAPI endpoints?",
    category: "Testing",
    content: {
      question: "How do you write unit tests for FastAPI endpoints?",
      answer: "pythonfrom fastapi.testclient import TestClient\nimport pytest\n\n# conftest.py - Test fixtures\n@pytest.fixture\ndef client():\n    return TestClient(app)\n\n@pytest.fixture\ndef test_db():\n    # Create test database\n    Base.metadata.create_all(bind=test_engine)\n    db = TestSessionLocal()\n    try:\n        yield db\n    finally:\n        db.close()\n        Base.metadata.drop_all(bind=test_engine)\n\n# test_users.py\ndef test_create_user(client):\n    response = client.post(\n        \"/users/\",\n        json={\"name\": \"Test User\", \"email\": \"test@example.com\"}\n    )\n    assert response.status_code == 200\n    assert response.json()[\"name\"] == \"Test User\"\n\ndef test_get_user(client, test_db):\n    # Setup: Create user\n    user = User(name=\"John\", email=\"john@example.com\")\n    test_db.add(user)\n    test_db.commit()\n    \n    # Test\n    response = client.get(f\"/users/{user.id}\")\n    assert response.status_code == 200\n    assert response.json()[\"email\"] == \"john@example.com\"\n\ndef test_user_not_found(client):\n    response = client.get(\"/users/9999\")\n    assert response.status_code == 404\n\ndef test_validation_error(client):\n    response = client.post(\n        \"/users/\",\n        json={\"name\": \"Test\"}  # Missing email\n    )\n    assert response.status_code == 422\n\n# Test authentication\ndef test_protected_endpoint(client):\n    response = client.get(\"/protected\")\n    assert response.status_code == 401  # No token\n\ndef test_with_authentication(client):\n    # Login first\n    login_response = client.post(\n        \"/login\",\n        json={\"username\": \"test\", \"password\": \"password\"}\n    )\n    token = login_response.json()[\"access_token\"]\n    \n    # Use token\n    response = client.get(\n        \"/protected\",\n        headers={\"Authorization\": f\"Bearer {token}\"}\n    )\n    assert response.status_code == 200\n\n# Parametrized tests\n@pytest.mark.parametrize(\"name,email,expected\", [\n    (\"John\", \"john@example.com\", 200),\n    (\"\", \"john@example.com\", 422),  # Empty name\n    (\"John\", \"invalid-email\", 422),  # Invalid email\n])\ndef test_user_validation(client, name, email, expected):\n    response = client.post(\n        \"/users/\",\n        json={\"name\": name, \"email\": email}\n    )\n    assert response.status_code == expected\n\n# Mock external services\nfrom unittest.mock import patch\n\ndef test_external_api(client):\n    with patch('app.services.external_api_call') as mock_api:\n        mock_api.return_value = {\"data\": \"mocked\"}\n        \n        response = client.get(\"/external\")\n        assert response.json() == {\"data\": \"mocked\"}\n        mock_api.assert_called_once()\n\n# Async tests\nimport pytest_asyncio\n\n@pytest.mark.asyncio\nasync def test_async_endpoint():\n    async with AsyncClient(app=app, base_url=\"http://test\") as ac:\n        response = await ac.get(\"/async-endpoint\")\n        assert response.status_code == 200",
      code: "from fastapi.testclient import TestClient\nimport pytest\n\n# conftest.py - Test fixtures\n@pytest.fixture\ndef client():\n    return TestClient(app)\n\n@pytest.fixture\ndef test_db():\n    # Create test database\n    Base.metadata.create_all(bind=test_engine)\n    db = TestSessionLocal()\n    try:\n        yield db\n    finally:\n        db.close()\n        Base.metadata.drop_all(bind=test_engine)\n\n# test_users.py\ndef test_create_user(client):\n    response = client.post(\n        \"/users/\",\n        json={\"name\": \"Test User\", \"email\": \"test@example.com\"}\n    )\n    assert response.status_code == 200\n    assert response.json()[\"name\"] == \"Test User\"\n\ndef test_get_user(client, test_db):\n    # Setup: Create user\n    user = User(name=\"John\", email=\"john@example.com\")\n    test_db.add(user)\n    test_db.commit()\n    \n    # Test\n    response = client.get(f\"/users/{user.id}\")\n    assert response.status_code == 200\n    assert response.json()[\"email\"] == \"john@example.com\"\n\ndef test_user_not_found(client):\n    response = client.get(\"/users/9999\")\n    assert response.status_code == 404\n\ndef test_validation_error(client):\n    response = client.post(\n        \"/users/\",\n        json={\"name\": \"Test\"}  # Missing email\n    )\n    assert response.status_code == 422\n\n# Test authentication\ndef test_protected_endpoint(client):\n    response = client.get(\"/protected\")\n    assert response.status_code == 401  # No token\n\ndef test_with_authentication(client):\n    # Login first\n    login_response = client.post(\n        \"/login\",\n        json={\"username\": \"test\", \"password\": \"password\"}\n    )\n    token = login_response.json()[\"access_token\"]\n    \n    # Use token\n    response = client.get(\n        \"/protected\",\n        headers={\"Authorization\": f\"Bearer {token}\"}\n    )\n    assert response.status_code == 200\n\n# Parametrized tests\n@pytest.mark.parametrize(\"name,email,expected\", [\n    (\"John\", \"john@example.com\", 200),\n    (\"\", \"john@example.com\", 422),  # Empty name\n    (\"John\", \"invalid-email\", 422),  # Invalid email\n])\ndef test_user_validation(client, name, email, expected):\n    response = client.post(\n        \"/users/\",\n        json={\"name\": name, \"email\": email}\n    )\n    assert response.status_code == expected\n\n# Mock external services\nfrom unittest.mock import patch\n\ndef test_external_api(client):\n    with patch('app.services.external_api_call') as mock_api:\n        mock_api.return_value = {\"data\": \"mocked\"}\n        \n        response = client.get(\"/external\")\n        assert response.json() == {\"data\": \"mocked\"}\n        mock_api.assert_called_once()\n\n# Async tests\nimport pytest_asyncio\n\n@pytest.mark.asyncio\nasync def test_async_endpoint():\n    async with AsyncClient(app=app, base_url=\"http://test\") as ac:\n        response = await ac.get(\"/async-endpoint\")\n        assert response.status_code == 200",
      explanation: "TestClient: FastAPI test panna built-in client. Real server run panna venaam.\nTest Structure:\n\nArrange: Setup data\nAct: Execute test\nAssert: Verify results\n\nFixtures:\n\nReusable test setup\nDatabase, clients, mock data\n@pytest.fixture decorator\n\nTest Types:\n1. Positive Tests:\n\nValid input, expected success\nStatus code 200/201\nData validation\n\n2. Negative Tests:\n\nInvalid input\nAuthentication failures\nNot found errors\nValidation errors\n\n3. Edge Cases:\n\nEmpty strings\nNull values\nLarge numbers\nSpecial characters\n\nBest Practices:\n\nIsolate tests:\n\nEach test independent\nNo shared state\nFresh database\n\n\nTest one thing:\n\nSingle assertion (ideally)\nClear purpose\n\n\nNaming:\n\ntest_<action>_<scenario>_<expected>\ntest_create_user_with_valid_data_returns_200\n\n\nCoverage:\n\nAll endpoints\nSuccess & failure paths\nEdge cases\n\n\nMock external:\n\nAPI calls\nEmail sending\nPayment gateways\n\n\n\nRunning Tests:\nbash# All tests\npytest\n\n# Specific file\npytest tests/test_users.py\n\n# Specific test\npytest tests/test_users.py::test_create_user\n\n# With coverage\npytest --cov=app tests/\n\n# Verbose\npytest -v\nTest Coverage Target:\n\nMinimum: 70%\nGood: 80%+\nExcellent: 90%+\n\n\nQ87-95: Quick Testing Questions"
    }
  },
  {
    id: 87,
    title: "What is the difference between unit tests and integration tests?",
    category: "Testing",
    content: {
      question: "What is the difference between unit tests and integration tests?",
    }
  },
  {
    id: 88,
    title: "How do you mock database in tests?",
    category: "Testing",
    content: {
      question: "How do you mock database in tests?",
    }
  },
  {
    id: 89,
    title: "What is pytest fixture scope?",
    category: "Testing",
    content: {
      question: "What is pytest fixture scope?",
    }
  },
  {
    id: 90,
    title: "How do you test async endpoints?",
    category: "Testing",
    content: {
      question: "How do you test async endpoints?",
    }
  },
  {
    id: 91,
    title: "What is test coverage and how to measure?",
    category: "Testing",
    content: {
      question: "What is test coverage and how to measure?",
    }
  },
  {
    id: 92,
    title: "How do you test file uploads?",
    category: "File Operations",
    content: {
      question: "How do you test file uploads?",
    }
  },
  {
    id: 93,
    title: "What is the difference between mock and patch?",
    category: "Testing",
    content: {
      question: "What is the difference between mock and patch?",
    }
  },
  {
    id: 94,
    title: "How do you test error handling?",
    category: "Testing",
    content: {
      question: "How do you test error handling?",
    }
  },
  {
    id: 95,
    title: "What is TDD (Test-Driven Development)?",
    category: "Testing",
    content: {
      question: "What is TDD (Test-Driven Development)?",
    }
  },
  {
    id: 96,
    title: "How do you deploy FastAPI with Docker?",
    category: "Deployment",
    content: {
      question: "How do you deploy FastAPI with Docker?",
      answer: "dockerfile# Dockerfile\nFROM python:3.11-slim\n\nWORKDIR /app\n\n# Install dependencies\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\n\n# Copy application\nCOPY . .\n\n# Run application\nCMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]\nyaml# docker-compose.yml\nversion: '3.8'\n\nservices:\n  web:\n    build: .\n    ports:\n      - \"8000:8000\"\n    environment:\n      - DATABASE_URL=postgresql://user:password@db:5432/dbname\n      - SECRET_KEY=${SECRET_KEY}\n    depends_on:\n      - db\n    restart: always\n  \n  db:\n    image: postgres:15\n    environment:\n      - POSTGRES_USER=user\n      - POSTGRES_PASSWORD=password\n      - POSTGRES_DB=dbname\n    volumes:\n      - postgres_data:/var/lib/postgresql/data\n  \n  nginx:\n    image: nginx:alpine\n    ports:\n      - \"80:80\"\n    volumes:\n      - ./nginx.conf:/etc/nginx/nginx.conf\n    depends_on:\n      - web\n\nvolumes:\n  postgres_data:\nnginx# nginx.conf\nevents {\n    worker_connections 1024;\n}\n\nhttp {\n    upstream fastapi {\n        server web:8000;\n    }\n\n    server {\n        listen 80;\n        \n        location / {\n            proxy_pass http://fastapi;\n            proxy_set_header Host $host;\n            proxy_set_header X-Real-IP $remote_addr;\n        }\n    }\n}\nbash# Build and run\ndocker-compose up --build\n\n# Production\ndocker-compose -f docker-compose.prod.yml up -d\n\n# View logs\ndocker-compose logs -f web\n\n# Scale\ndocker-compose up --scale web=3",
      code: ":3.11-slim\n\nWORKDIR /app\n\n# Install dependencies\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\n\n# Copy application\nCOPY . .\n\n# Run application\nCMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]\nyaml# docker-compose.yml\nversion: '3.8'\n\nservices:\n  web:\n    build: .\n    ports:\n      - \"8000:8000\"\n    environment:\n      - DATABASE_URL=postgresql://user:password@db:5432/dbname\n      - SECRET_KEY=${SECRET_KEY}\n    depends_on:\n      - db\n    restart: always\n  \n  db:\n    image: postgres:15\n    environment:\n      - POSTGRES_USER=user\n      - POSTGRES_PASSWORD=password\n      - POSTGRES_DB=dbname\n    volumes:\n      - postgres_data:/var/lib/postgresql/data\n  \n  nginx:\n    image: nginx:alpine\n    ports:\n      - \"80:80\"\n    volumes:\n      - ./nginx.conf:/etc/nginx/nginx.conf\n    depends_on:\n      - web\n\nvolumes:\n  postgres_data:\nnginx# nginx.conf\nevents {\n    worker_connections 1024;\n}\n\nhttp {\n    upstream fastapi {\n        server web:8000;\n    }\n\n    server {\n        listen 80;\n        \n        location / {\n            proxy_pass http://fastapi;\n            proxy_set_header Host $host;\n            proxy_set_header X-Real-IP $remote_addr;\n        }\n    }\n}\nbash# Build and run\ndocker-compose up --build\n\n# Production\ndocker-compose -f docker-compose.prod.yml up -d\n\n# View logs\ndocker-compose logs -f web\n\n# Scale\ndocker-compose up --scale web=3",
      explanation: "Docker Benefits:\n\nConsistent environment (dev = prod)\nEasy deployment\nIsolation\nScalability\n\nDockerfile Best Practices:\n\nUse slim images:\n\npython:3.11-slim lightweight\nFaster build & deploy\n\n\nLayer optimization:\n\nRequirements first (cache reuse)\nCode last (frequent changes)\n\n\nSecurity:\n\nNon-root user run pannunga\nUpdate packages\nScan vulnerabilities\n\n\n\ndocker-compose:\n\nMultiple services orchestrate\nDatabase, Redis, Nginx ellam\nProduction mari setup\n\nNginx:\n\nReverse proxy\nLoad balancing\nSSL termination\nStatic files serve\n\nProduction Deployment:\n\nBuild optimized image\nPush to registry (Docker Hub, AWS ECR)\nPull in production server\nRun with environment variables\nSetup monitoring\n\n\nQ97-105: Quick Deployment Questions"
    }
  },
  {
    id: 97,
    title: "How do you handle environment variables in production?",
    category: "Deployment",
    content: {
      question: "How do you handle environment variables in production?",
    }
  },
  {
    id: 98,
    title: "What is the difference between development and production settings?",
    category: "Deployment",
    content: {
      question: "What is the difference between development and production settings?",
    }
  },
  {
    id: 99,
    title: "How do you implement health check endpoints?",
    category: "Deployment",
    content: {
      question: "How do you implement health check endpoints?",
    }
  },
  {
    id: 100,
    title: "How do you implement logging in production?",
    category: "Deployment",
    content: {
      question: "How do you implement logging in production?",
    }
  },
  {
    id: 101,
    title: "What is the recommended number of workers for Uvicorn?",
    category: "Deployment",
    content: {
      question: "What is the recommended number of workers for Uvicorn?",
    }
  },
  {
    id: 102,
    title: "How do you implement graceful shutdown?",
    category: "Deployment",
    content: {
      question: "How do you implement graceful shutdown?",
    }
  },
  {
    id: 103,
    title: "What is the difference between Uvicorn and Gunicorn?",
    category: "Deployment",
    content: {
      question: "What is the difference between Uvicorn and Gunicorn?",
    }
  },
  {
    id: 104,
    title: "How do you implement zero-downtime deployment?",
    category: "Deployment",
    content: {
      question: "How do you implement zero-downtime deployment?",
    }
  },
  {
    id: 105,
    title: "What monitoring tools should you use?",
    category: "Deployment",
    content: {
      question: "What monitoring tools should you use?",
    }
  },
  {
    id: 106,
    title: "How would you design a file upload system with progress tracking?",
    category: "Real-world Projects",
    content: {
      question: "How would you design a file upload system with progress tracking?",
      answer: "pythonfrom fastapi import UploadFile, WebSocket\nimport asyncio\n\n# Upload with chunks\n@app.post(\"/upload\")\nasync def upload_file(file: UploadFile):\n    upload_id = str(uuid.uuid4())\n    file_path = f\"uploads/{upload_id}_{file.filename}\"\n    \n    total_size = 0\n    with open(file_path, \"wb\") as f:\n        while chunk := await file.read(1024 * 1024):  # 1MB chunks\n            f.write(chunk)\n            total_size += len(chunk)\n            \n            # Update progress in Redis/database\n            await update_progress(upload_id, total_size)\n    \n    return {\"upload_id\": upload_id, \"size\": total_size}\n\n# Progress tracking via WebSocket\n@app.websocket(\"/upload/progress/{upload_id}\")\nasync def progress_websocket(websocket: WebSocket, upload_id: str):\n    await websocket.accept()\n    \n    while True:\n        progress = await get_progress(upload_id)\n        await websocket.send_json(progress)\n        \n        if progress[\"status\"] == \"complete\":\n            break\n        \n        await asyncio.sleep(0.5)\n    \n    await websocket.close()\n\n# S3 upload with pre-signed URL\n@app.post(\"/upload/presigned\")\nasync def get_presigned_url(filename: str):\n    s3_client = boto3.client('s3')\n    \n    presigned_url = s3_client.generate_presigned_post(\n        Bucket='my-bucket',\n        Key=f'uploads/{filename}',\n        ExpiresIn=3600\n    )\n    \n    return presigned_url\nTanglish: Large files-ku chunked upload. Progress track panna Redis/WebSocket. Production-la S3 presigned URL use panni direct upload. Server load kammi.",
      code: "from fastapi import UploadFile, WebSocket\nimport asyncio\n\n# Upload with chunks\n@app.post(\"/upload\")\nasync def upload_file(file: UploadFile):\n    upload_id = str(uuid.uuid4())\n    file_path = f\"uploads/{upload_id}_{file.filename}\"\n    \n    total_size = 0\n    with open(file_path, \"wb\") as f:\n        while chunk := await file.read(1024 * 1024):  # 1MB chunks\n            f.write(chunk)\n            total_size += len(chunk)\n            \n            # Update progress in Redis/database\n            await update_progress(upload_id, total_size)\n    \n    return {\"upload_id\": upload_id, \"size\": total_size}\n\n# Progress tracking via WebSocket\n@app.websocket(\"/upload/progress/{upload_id}\")\nasync def progress_websocket(websocket: WebSocket, upload_id: str):\n    await websocket.accept()\n    \n    while True:\n        progress = await get_progress(upload_id)\n        await websocket.send_json(progress)\n        \n        if progress[\"status\"] == \"complete\":\n            break\n        \n        await asyncio.sleep(0.5)\n    \n    await websocket.close()\n\n# S3 upload with pre-signed URL\n@app.post(\"/upload/presigned\")\nasync def get_presigned_url(filename: str):\n    s3_client = boto3.client('s3')\n    \n    presigned_url = s3_client.generate_presigned_post(\n        Bucket='my-bucket',\n        Key=f'uploads/{filename}',\n        ExpiresIn=3600\n    )\n    \n    return presigned_url\nTanglish: Large files-ku chunked upload. Progress track panna Redis/WebSocket. Production-la S3 presigned URL use panni direct upload. Server load kammi.",
    }
  },
  {
    id: 107,
    title: "How would you implement a notification system?",
    category: "Real-world Projects",
    content: {
      question: "How would you implement a notification system?",
      answer: "python# In-app notifications\nclass Notification(Base):\n    __tablename__ = \"notifications\"\n    id = Column(Integer, primary_key=True)\n    user_id = Column(Integer, ForeignKey(\"users.id\"))\n    message = Column(String)\n    read = Column(Boolean, default=False)\n    created_at = Column(DateTime, default=datetime.utcnow)\n\n@app.get(\"/notifications\")\ndef get_notifications(\n    current_user: User = Depends(get_current_user),\n    db: Session = Depends(get_db)\n):\n    notifications = db.query(Notification).filter(\n        Notification.user_id == current_user.id,\n        Notification.read == False\n    ).order_by(Notification.created_at.desc()).all()\n    \n    return notifications\n\n# Real-time with WebSocket\nactive_connections = {}\n\n@app.websocket(\"/ws/notifications/{user_id}\")\nasync def websocket_notifications(websocket: WebSocket, user_id: int):\n    await websocket.accept()\n    active_connections[user_id] = websocket\n    \n    try:\n        while True:\n            await websocket.receive_text()\n    except WebSocketDisconnect:\n        del active_connections[user_id]\n\nasync def send_notification(user_id: int, message: str):\n    # Save to database\n    # ...\n    \n    # Send real-time if user connected\n    if user_id in active_connections:\n        await active_connections[user_id].send_json({\n            \"message\": message,\n            \"timestamp\": datetime.now().isoformat()\n        })\n\n# Email notifications (background)\ndef send_email_notification(email: str, message: str):\n    # SendGrid, AWS SES, etc.\n    pass\n\n@app.post(\"/notify\")\nasync def notify_user(\n    user_id: int,\n    message: str,\n    background_tasks: BackgroundTasks\n):\n    await send_notification(user_id, message)\n    background_tasks.add_task(send_email_notification, user.email, message)\n    return {\"status\": \"sent\"}\nTanglish: Multiple channels - in-app, real-time (WebSocket), email, push. Database-la store pannunga (history). Background tasks email-ku. FCM use panni mobile push.",
      code: "# In-app notifications\nclass Notification(Base):\n    __tablename__ = \"notifications\"\n    id = Column(Integer, primary_key=True)\n    user_id = Column(Integer, ForeignKey(\"users.id\"))\n    message = Column(String)\n    read = Column(Boolean, default=False)\n    created_at = Column(DateTime, default=datetime.utcnow)\n\n@app.get(\"/notifications\")\ndef get_notifications(\n    current_user: User = Depends(get_current_user),\n    db: Session = Depends(get_db)\n):\n    notifications = db.query(Notification).filter(\n        Notification.user_id == current_user.id,\n        Notification.read == False\n    ).order_by(Notification.created_at.desc()).all()\n    \n    return notifications\n\n# Real-time with WebSocket\nactive_connections = {}\n\n@app.websocket(\"/ws/notifications/{user_id}\")\nasync def websocket_notifications(websocket: WebSocket, user_id: int):\n    await websocket.accept()\n    active_connections[user_id] = websocket\n    \n    try:\n        while True:\n            await websocket.receive_text()\n    except WebSocketDisconnect:\n        del active_connections[user_id]\n\nasync def send_notification(user_id: int, message: str):\n    # Save to database\n    # ...\n    \n    # Send real-time if user connected\n    if user_id in active_connections:\n        await active_connections[user_id].send_json({\n            \"message\": message,\n            \"timestamp\": datetime.now().isoformat()\n        })\n\n# Email notifications (background)\ndef send_email_notification(email: str, message: str):\n    # SendGrid, AWS SES, etc.\n    pass\n\n@app.post(\"/notify\")\nasync def notify_user(\n    user_id: int,\n    message: str,\n    background_tasks: BackgroundTasks\n):\n    await send_notification(user_id, message)\n    background_tasks.add_task(send_email_notification, user.email, message)\n    return {\"status\": \"sent\"}\nTanglish: Multiple channels - in-app, real-time (WebSocket), email, push. Database-la store pannunga (history). Background tasks email-ku. FCM use panni mobile push.",
    }
  },
  {
    id: 108,
    title: "How would you implement a search functionality with filters?",
    category: "Real-world Projects",
    content: {
      question: "How would you implement a search functionality with filters?",
      answer: "pythonfrom typing import Optional\n\n@app.get(\"/products/search\")\ndef search_products(\n    query: Optional[str] = None,\n    category: Optional[str] = None,\n    min_price: Optional[float] = None,\n    max_price: Optional[float] = None,\n    sort_by: str = \"created_at\",\n    sort_order: str = \"desc\",\n    skip: int = 0,\n    limit: int = 10,\n    db: Session = Depends(get_db)\n):\n    # Build query dynamically\n    products_query = db.query(Product)\n    \n    # Text search\n    if query:\n        products_query = products_query.filter(\n            or_(\n                Product.name.ilike(f\"%{query}%\"),\n                Product.description.ilike(f\"%{query}%\")\n            )\n        )\n    \n    # Category filter\n    if category:\n        products_query = products_query.filter(Product.category == category)\n    \n    # Price range\n    if min_price:\n        products_query = products_query.filter(Product.price >= min_price)\n    if max_price:\n        products_query = products_query.filter(Product.price <= max_price)\n    \n    # Sorting\n    if sort_order == \"asc\":\n        products_query = products_query.order_by(asc(getattr(Product, sort_by)))\n    else:\n        products_query = products_query.order_by(desc(getattr(Product, sort_by)))\n    \n    # Get total count\n    total = products_query.count()\n    \n    # Pagination\n    products = products_query.offset(skip).limit(limit).all()\n    \n    return {\n        \"total\": total,\n        \"items\": products,\n        \"page\": skip // limit + 1,\n        \"pages\": (total + limit - 1) // limit\n    }\n\n# With Elasticsearch (better for large datasets)\nfrom elasticsearch import Elasticsearch\n\nes = Elasticsearch(['localhost:9200'])\n\n@app.get(\"/products/search/advanced\")\nasync def advanced_search(query: str):\n    result = es.search(\n        index=\"products\",\n        body={\n            \"query\": {\n                \"multi_match\": {\n                    \"query\": query,\n                    \"fields\": [\"name^2\", \"description\", \"category\"]\n                }\n            },\n            \"size\": 10\n        }\n    )\n    \n    return result['hits']['hits']\nTanglish: Query builder pattern use pannunga. Filters optional. PostgreSQL full-text search or Elasticsearch. Large datasets-ku Elasticsearch must. Faceted search implement pannalam (category counts).\n\nQ109-120: Quick Real-World Questions",
      code: "from typing import Optional\n\n@app.get(\"/products/search\")\ndef search_products(\n    query: Optional[str] = None,\n    category: Optional[str] = None,\n    min_price: Optional[float] = None,\n    max_price: Optional[float] = None,\n    sort_by: str = \"created_at\",\n    sort_order: str = \"desc\",\n    skip: int = 0,\n    limit: int = 10,\n    db: Session = Depends(get_db)\n):\n    # Build query dynamically\n    products_query = db.query(Product)\n    \n    # Text search\n    if query:\n        products_query = products_query.filter(\n            or_(\n                Product.name.ilike(f\"%{query}%\"),\n                Product.description.ilike(f\"%{query}%\")\n            )\n        )\n    \n    # Category filter\n    if category:\n        products_query = products_query.filter(Product.category == category)\n    \n    # Price range\n    if min_price:\n        products_query = products_query.filter(Product.price >= min_price)\n    if max_price:\n        products_query = products_query.filter(Product.price <= max_price)\n    \n    # Sorting\n    if sort_order == \"asc\":\n        products_query = products_query.order_by(asc(getattr(Product, sort_by)))\n    else:\n        products_query = products_query.order_by(desc(getattr(Product, sort_by)))\n    \n    # Get total count\n    total = products_query.count()\n    \n    # Pagination\n    products = products_query.offset(skip).limit(limit).all()\n    \n    return {\n        \"total\": total,\n        \"items\": products,\n        \"page\": skip // limit + 1,\n        \"pages\": (total + limit - 1) // limit\n    }\n\n# With Elasticsearch (better for large datasets)\nfrom elasticsearch import Elasticsearch\n\nes = Elasticsearch(['localhost:9200'])\n\n@app.get(\"/products/search/advanced\")\nasync def advanced_search(query: str):\n    result = es.search(\n        index=\"products\",\n        body={\n            \"query\": {\n                \"multi_match\": {\n                    \"query\": query,\n                    \"fields\": [\"name^2\", \"description\", \"category\"]\n                }\n            },\n            \"size\": 10\n        }\n    )\n    \n    return result['hits']['hits']\nTanglish: Query builder pattern use pannunga. Filters optional. PostgreSQL full-text search or Elasticsearch. Large datasets-ku Elasticsearch must. Faceted search implement pannalam (category counts).\n\nQ109-120: Quick Real-World Questions",
    }
  },
  {
    id: 109,
    title: "How would you implement pagination for large datasets?",
    category: "Real-world Projects",
    content: {
      question: "How would you implement pagination for large datasets?",
    }
  },
  {
    id: 110,
    title: "How would you implement a shopping cart?",
    category: "Real-world Projects",
    content: {
      question: "How would you implement a shopping cart?",
    }
  },
  {
    id: 111,
    title: "How would you handle large CSV imports?",
    category: "Real-world Projects",
    content: {
      question: "How would you handle large CSV imports?",
    }
  },
  {
    id: 112,
    title: "How would you implement email verification?",
    category: "Real-world Projects",
    content: {
      question: "How would you implement email verification?",
    }
  },
  {
    id: 113,
    title: "How would you implement a job queue system?",
    category: "Real-world Projects",
    content: {
      question: "How would you implement a job queue system?",
    }
  },
  {
    id: 114,
    title: "How would you implement real-time chat?",
    category: "WebSockets & Real-time",
    content: {
      question: "How would you implement real-time chat?",
    }
  },
  {
    id: 115,
    title: "How would you implement rate-based pricing?",
    category: "Real-world Projects",
    content: {
      question: "How would you implement rate-based pricing?",
    }
  },
  {
    id: 116,
    title: "How would you implement multi-language support (i18n)?",
    category: "Real-world Projects",
    content: {
      question: "How would you implement multi-language support (i18n)?",
    }
  },
  {
    id: 117,
    title: "How would you implement scheduled tasks?",
    category: "Real-world Projects",
    content: {
      question: "How would you implement scheduled tasks?",
    }
  },
  {
    id: 118,
    title: "How would you implement a referral system?",
    category: "Real-world Projects",
    content: {
      question: "How would you implement a referral system?",
    }
  },
  {
    id: 119,
    title: "How would you implement an admin dashboard API?",
    category: "Real-world Projects",
    content: {
      question: "How would you implement an admin dashboard API?",
    }
  },
  {
    id: 120,
    title: "How would you handle API versioning deprecation?",
    category: "API Design",
    content: {
      question: "How would you handle API versioning deprecation?",
    }
  },
];
