pipeline {
    agent any

    environment {
        PATH = "/usr/local/bin:${env.PATH}"
        PROJECT_NAME = "sgu"
    }

    stages {

        stage('🧹 Parando y limpiando servicios anteriores') {
            steps {
                sh '''
                    echo "Deteniendo servicios anteriores..."
                    docker compose -p ${PROJECT_NAME} down || true

                    echo "Eliminando contenedores antiguos..."
                    docker rm -f $(docker ps -aq --filter "name=${PROJECT_NAME}-") || true

                    echo "Eliminando imágenes anteriores..."
                    IMAGES=$(docker images --filter "reference=*${PROJECT_NAME}*" -q)
                    if [ -n "$IMAGES" ]; then
                        docker rmi -f $IMAGES || true
                    else
                        echo "No hay imágenes para eliminar."
                    fi
                '''
            }
        }

        stage('Obteniendo actualización del repositorio') {
            steps {
                checkout scm
            }
        }

        stage('Creando red y volumen si no existen') {
            steps {
                sh '''
                    docker network create --driver bridge sgu-net || true
                    docker volume create sgu-volume || true
                '''
            }
        }

        stage('Construyendo y desplegando servicios') {
            steps {
                sh '''
                    echo "Construyendo imágenes y levantando servicios..."
                    docker compose -p ${PROJECT_NAME} up --build -d
                '''
            }
        }
    }

    post {
        success {
            echo 'Pipeline ejecutado con éxito. Revisa tu frontend en http://localhost:3000'
        }

        failure {
            echo 'Hubo un error al ejecutar el pipeline. Revisa los logs para más detalles.'
        }

        always {
            echo 'Pipeline finalizado.'
        }
    }

}
