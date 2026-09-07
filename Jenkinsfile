
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                checkout scm
            }
        }

        stage('Verify Files') {
            steps {
                echo 'Checking project files...'
                sh 'ls -la'
                sh 'test -f UserRegistration.html'
            }
        }

        stage('Build') {
            steps {
                echo 'Building HTML project...'
                echo 'No compilation required for HTML.'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing HTML project...'
                sh 'test -f UserRegistration.html'
                echo 'HTML file exists. Test passed!'
            }
        }
    }

    post {
        success {
            echo 'CI Pipeline completed successfully!'
        }

        failure {
            echo 'CI Pipeline failed. Check the console output.'
        }
    }
}
