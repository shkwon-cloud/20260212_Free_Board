from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

# Look for .env in current directory and parent directory (root)
load_dotenv()
load_dotenv("../.env")

# MySQL connection string: mysql+pymysql://user:password@host:port/db_name
SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL", "mysql+pymysql://root:mysql1234@localhost:3306/openboard")

# Create database if not exists
def create_database():
    import pymysql
    from urllib.parse import urlparse
    
    # Simple parsing of the URL
    # format: mysql+pymysql://user:password@host:port/dbname
    url = SQLALCHEMY_DATABASE_URL
    if "+" in url:
        url = url.split("+", 1)[1]
    
    parsed = urlparse(url)
    db_name = parsed.path.lstrip('/')
    db_host = parsed.hostname
    db_port = parsed.port or 3306
    db_user = parsed.username
    db_password = parsed.password

    try:
        conn = pymysql.connect(
            host=db_host,
            port=db_port,
            user=db_user,
            password=db_password
        )
        with conn.cursor() as cursor:
            cursor.execute(f"CREATE DATABASE IF NOT EXISTS {db_name} CHARACTER SET utf8mb4")
        conn.commit()
        conn.close()
    except Exception as e:
        print(f"Error creating database: {e}")

create_database()

engine = create_engine(
    SQLALCHEMY_DATABASE_URL
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
