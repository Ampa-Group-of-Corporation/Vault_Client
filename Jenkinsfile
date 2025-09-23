pipeline {
    agent any

    environment {
        DEPLOY_USER = "tech-mfc-server"        // replace with your SSH username
        DEPLOY_SERVER = "techmfcserver"  // replace with your server IP/hostname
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
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test -- --watchAll=false'
            }
        }

        stage('Archive Artifacts') {
            steps {
                archiveArtifacts artifacts: 'build/**', fingerprint: true
            }
        }

        stage('Deploy to Server') {
            steps {
                sh '''
                echo "Deploying build files to server..."
                scp -r build/* ${DEPLOY_USER}@${DEPLOY_SERVER}:${DEPLOY_PATH}/

                echo "Restarting Nginx on server..."
                ssh ${DEPLOY_USER}@${DEPLOY_SERVER} 'sudo systemctl restart nginx'
                '''
            }
        }
    }

    post {
        success {
            echo "✅ Build & Deploy completed successfully!"
        }
        failure {
            echo "❌ Build failed!"
        }
    }
}
