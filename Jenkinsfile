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

        stage('Build') {
            steps {
                sh 'CI=false npm run build'
                sh 'ls -l'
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
