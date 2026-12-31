FROM python:3.12-slim
WORKDIR /app
COPY taskboard/requirements.txt .
RUN pip install -r requirements.txt
COPY taskboard/ .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]