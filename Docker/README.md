# To start server in local
```
cd into Docker folder
node server.js
```
# to create image
```
docker build -t myapp .
```

# to list images

```
docker image ls
```

# to run container

```
docker run -d -p 3002:3000 --name myapp-container myapp
```

