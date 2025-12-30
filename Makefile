install:
	cd client && npm install
	cd server && npm install

start-backend:
	cd server && npm start

start-frontend:
	cd client && npm run dev
