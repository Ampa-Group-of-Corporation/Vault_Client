pipeline {
    agent any

    environment {
        DEPLOY_PATH = "/var/www/html/test-mfc-frontend"
        IMAGE_NAME     = 'test-mfc-vault'
        CONTAINER_NAME = 'test-mfc-vault-container'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build') {
            steps {
                sh 'CI=false npm run build'
                sh 'ls -l'
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    dockerImage = docker.build("${IMAGE_NAME}:${env.BUILD_NUMBER}")
                }
            }
        }

        stage('Run Docker Container') {
            steps {
                script {
                    sh """
                    # Stop & remove old container if exists
                    if [ \$(docker ps -q -f name=${CONTAINER_NAME}) ]; then
                        docker stop ${CONTAINER_NAME}
                        docker rm ${CONTAINER_NAME}
                    fi

                    docker run -d --name ${CONTAINER_NAME} -p 9000:9000 ${IMAGE_NAME}:${env.BUILD_NUMBER}
                    """
                }
            }
        }

        stage('Deploy to Server') {
            steps {
                sh '''
                echo "📂 Copying build files..."
                cp -r build/* ${DEPLOY_PATH}/

                echo "🌐 Restarting Nginx..."
                sudo systemctl restart nginx

                echo "✅ Deployment complete!"
                '''
            }
        } 
    }

    post {
        success {
            echo "✅ Build & Deploy completed successfully!"
        }
        failure {
            echo "❌ Build failed! Check permissions or paths."
        }
    }
}
