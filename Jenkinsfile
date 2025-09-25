pipeline {
    agent any

    environment {
        DEPLOY_PATH = "/var/www/html/test-mfc-frontend"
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

        stage('Build React App') {
            steps {
                sh '''
                echo "📦 Building React app with Firebase ENV..."
                CI=false npm run build
                '''
                sh 'ls -l build'
            }
        }

        stage('Deploy to Server') {
            steps {
                sh '''
                echo "Cleaning old files..."
                sudo rm -rf ${DEPLOY_PATH}/*

                echo "Copying new build files..."
                cp -r build/* ${DEPLOY_PATH}/

                echo "Restarting Nginx..."
                sudo systemctl restart nginx

                echo "Deployment complete!"
                '''
            }
        }
    }

    post {
        success {
            echo "✅ Build & Deployment successful!"
        }
        failure {
            echo "❌ Build failed! Check logs & permissions."
        }
    }
}
