# PREPARATION DE VOTRE ENVIRONNEMENT POUR LE MODULE NOSQL

## OBJECTIFS PEDAGOGIQUES

* Compréhension des bases du NoSQL : Introduction aux concepts NoSQL, avec une mise en perspective des avantages par rapport aux bases de données relationnelles.
* Rappel des opérations CRUD et du framework d’agrégation : Apprentissage des opérations CRUD (Create, Read, Update, Delete) et des requêtes complexes avec le framework d’agrégation
* Combinaison des CRUD avec des conditions structurelles
* Mise en place d’une solution de haute disponibilité : Compréhension du théorème CAP et application des concepts de réplicas, sharding et gestion de clusters pour assurer la haute disponibilité dans MongoDB.




# Préparer son environnement de Travail

Les travaux pratiques du module s'appuieront sur un environnement conteneurisé.
Toutes les applications que nous utiliserons feront parties du catalogue Docker Hub et nous détaillerons dans la suite de ce README les étapes à suivre :

* 1 - Prérequis matériel    
* 2 - Installer Docker Desktop
* 3 - Télécharger les images docker

La création d'un compte Docker Hub est fortement recommandé pour les accès aux images :

https://app.docker.com/signup


## 1 - Prérequis

 Même si la conteneurisation à l'avantage d'être légère, les prérequis matériels pour suivre ce module sont les suivants :
* > 4Go de RAM
* > 4 cores
* > 5 Go d'espace disque libre

En termes de privilèges, vous devrez disposer des droits d'administrateur sur votre machine.
Vous devrez disposer d'un client git ou d'un IDE disposant des fonctionnalités git.


## 2 - Installation de Docker desktop

Docker fournit un logiciel Docker Desktop pour déployer très facilement et rapidement des applications par le biais d'images docker.
Vous pourrez télécharger Docker Desktop à l’url suivante :

https://www.docker.com/products/docker-desktop

---
**NOTE**

Selon la version de votre Windows, il peut vous être demandé d'installer WSL 2.
---

Le tableau de bord ci-dessous s’affichera :

---
**WARNING**

Si c'est la première fois que vous installez Docker Desktop le tableau des containers sera vide mais ne vous inquiétez pas c'est que temporaire.

---


![Docker Desktop](./images/docker_desktop.png)

Pour travailler avec docker on pourrait utiliser l'interface graphique fournie par Docker Desktop mais pour des raisons de facilité et de cohérence d'environnement il est fortement recommandé d'utiliser les invites de commande.

Ouvrez un terminal ou un powershell si vous êtes sous Windows

---
**WARNING**

Si vous êtes sur Windows, ne confondez pas MSDOS et Powershell.

---

---
**WARNING**

Pour ceux qui sont sous Linux, il est probable que le plugin compose ne soit pas installé en même temps que docker desktop.
Pour vérifier que le plugin compose est bien installé avec docker, exécutez dans un terminal la commande suivante :
`docker compose --help`

Si vous n'obtenez pas l'aide de `docker compose` alors vous devrez installer le plugin.
Le guide d'installation est par ici : https://docs.docker.com/compose/install/linux/

---

## 3 - Télécharger les images docker

Dans le répertoire de votre choix `$monrepertoire`, cloner le répertoire gitlab suivant :

```
cd $monrepertoire
git clone https://github.com/oaidel38090/mongo_iut_2027.git
```

Positionner vous à présent dans le répertoire `mongo_iut_2027/docker` puis télécharger l'ensemble des images docker nécessaire à la formation avec la commande suivante :

```
docker compose pull
```

L'ensemble des cours et TP est disponible dans le répertoire gitlab lequel sera mis à jour au fur et à mesure des avancées.

Pour vérifier que votre environnement est opérationnel lancer la commande suivante :

```
cd $monrepertoire/mongo_iut_2027/docker
docker compose up -d jupyterlab
```

Cette commande va lancer l'application jupyterlab sur votre ordinateur et sera accessible à l'url [http://127.0.0.1:8888/lab](http://127.0.0.1:8888/lab).
La page suivante devrait apparaitre :


![jupyter.png](./images/jupyterlab.png)

Pour arrêter l'application jupyterlab, il vous suffit d'exécuter la commande suivante :

```
docker stop jupyterlab
```

## 2 - Installation de NoSQLBOOSTER

NosqlBooster est un client graphique gratuit pour MongoDB. Il est téléchargeable à l’url suivante :

https://www.nosqlbooster.com/downloads

Télécharger le et installer le.


Bravo, vous êtes à présent prêt à suivre le module.
