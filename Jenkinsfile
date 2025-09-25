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
                # Cleaning and copying done with sudo to avoid permissions issues
                echo "Cleaning old files..."
                sudo rm -rf ${DEPLOY_PATH}/*

                echo "Copying new build files..."
                sudo cp -r build/* ${DEPLOY_PATH}/

                # Ensure Nginx can read the files by setting ownership to www-data (common web server user)
                echo "Setting file permissions..."
                sudo chown -R www-data:www-data ${DEPLOY_PATH}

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
