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
                bat 'dir'
                bat 'if exist event-registration-form\\UserRegistration.html (echo File found) else (exit 1)'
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
                bat 'if exist event-registration-form\\UserRegistration.html (echo Test passed!) else (exit 1)'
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
