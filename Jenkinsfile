pipeline {
    agent any

    environment {
        DEPLOY_PATH = "/var/www/test_vault"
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
