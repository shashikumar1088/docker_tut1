FROM node
#create folder in container
WORKDIR /myapp
#copy package.json and package-lock.json to the container
COPY package*.json ./
#install dependencies
RUN npm install
#copy the rest of the application code to the container
COPY . .
#Above command copies all files from the current directory to the /myapp directory in the container
#it also copies unnessary files like .git, node_modules, etc.
#to avoid this, we can use a .dockerignore file to exclude these files

# Build the NestJS app
RUN npm run build
# we are not running the application directly here
# instead, we are using the CMD instruction to specify the command to run when the container starts
#RUN npm run start:prod;
CMD ["npm","run", "start:prod"]



