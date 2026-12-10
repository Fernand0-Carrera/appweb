import Phaser from 'phaser';

const ANCHO = 800;
const ALTO = 600;
const NUMERO_CARAS = 7;

export default class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload() {
    this.load.on('loaderror', (archivo) => {
      console.error('No se pudo cargar:', archivo.src);
    });

    this.load.image('fondo', '/assets/fondo.jpg');
    this.load.image('perder', '/assets/perder-juego.jpg');

    for (let i = 0; i < NUMERO_CARAS; i++) {
      this.load.image(`cara${i}`, `/assets/cara${i}.png`);
    }
  }

  create() {
    this.puntos = 0;
    this.tiempo = 30;
    this.aciertos = 0;
    this.errores = 0;
    this.finalizado = false;
    this.bloqueado = false;

    // Mejora 1: Récord local con localStorage
    this.record = Number(localStorage.getItem('record_acierta_epn')) || 0;

    this.add.image(ANCHO / 2, ALTO / 2, 'fondo')
      .setDisplaySize(ANCHO, ALTO);

    this.add.rectangle(400, 300, 800, 600, 0x0b1020, 0.76);

    this.add.text(400, 38, 'ACIERTA LA IMAGEN', {
      fontFamily: 'Arial', fontSize: '34px', color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.textoPuntos = this.add.text(30, 85, 'Puntos: 0', {
      fontFamily: 'Arial', fontSize: '20px', color: '#ffffff'
    });

    // Mejora 2: Contador de errores en pantalla durante el juego
    this.textoErrores = this.add.text(220, 85, 'Errores: 0', {
      fontFamily: 'Arial', fontSize: '20px', color: '#fca5a5'
    });

    this.textoRecord = this.add.text(420, 85, `Récord: ${this.record}`, {
      fontFamily: 'Arial', fontSize: '20px', color: '#fde047'
    });

    this.textoTiempo = this.add.text(770, 85, 'Tiempo: 30', {
      fontFamily: 'Arial', fontSize: '20px', color: '#ffffff'
    }).setOrigin(1, 0);

    this.add.text(400, 145, 'Encuentra el personaje que aparece aquí:', {
      fontFamily: 'Arial', fontSize: '20px', color: '#dbeafe'
    }).setOrigin(0.5);

    this.add.rectangle(400, 251, 183, 165, 0xffffff, 0.96)
      .setStrokeStyle(4, 0x38bdf8);

    this.imagenObjetivo = this.add.image(400, 250, 'cara0');

    this.textoMensaje = this.add.text(400, 365, 'Selecciona una opción', {
      fontFamily: 'Arial', fontSize: '21px', color: '#ffffff'
    }).setOrigin(0.5);

    const posiciones = [116, 305, 495, 684];
    this.opciones = [];

    posiciones.forEach((x, indice) => {
      this.add.rectangle(x, 475, 158, 155, 0xffffff, 0.96)
        .setStrokeStyle(3, 0x93c5fd);

      const imagen = this.add.image(x, 463, 'cara0');
      imagen.setInteractive({ useHandCursor: true });
      imagen.on('pointerdown', () => this.evaluarRespuesta(indice));
      this.opciones.push(imagen);

      this.add.text(x, 532, `Opción ${indice + 1}`, {
        fontFamily: 'Arial', fontSize: '17px', color: '#15203b',
        fontStyle: 'bold'
      }).setOrigin(0.5);
    });

    this.nuevaRonda();

    this.cronometro = this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        if (this.finalizado) return;
        this.tiempo -= 1;
        this.textoTiempo.setText(`Tiempo: ${this.tiempo}`);
        if (this.tiempo <= 0) this.terminarJuego();
      }
    });
  }

  escalarDentro(imagen, maxAncho, maxAlto) {
    const escala = Math.min(maxAncho / imagen.width, maxAlto / imagen.height);
    imagen.setScale(escala);
  }

  nuevaRonda() {
    if (this.finalizado) return;
    this.bloqueado = false;

    const disponibles = Array.from({ length: NUMERO_CARAS }, (_, i) => `cara${i}`);
    const seleccionadas = Phaser.Utils.Array.Shuffle(disponibles).slice(0, 4);

    this.solucion = Phaser.Math.Between(0, 3);
    this.imagenObjetivo.setTexture(seleccionadas[this.solucion]);
    this.escalarDentro(this.imagenObjetivo, 135, 135);

    this.opciones.forEach((imagen, i) => {
      imagen.setTexture(seleccionadas[i]);
      this.escalarDentro(imagen, 122, 112);
    });

    this.textoMensaje.setText('Selecciona una opción')
      .setColor('#ffffff');
  }

  evaluarRespuesta(indice) {
    if (this.finalizado || this.bloqueado) return;
    this.bloqueado = true;

    if (indice === this.solucion) {
      this.puntos += 10;
      this.aciertos += 1;
      // Mejora 3: Bonificación de +2 segundos por acierto
      this.tiempo += 2;

      if (this.puntos > this.record) {
        this.record = this.puntos;
        localStorage.setItem('record_acierta_epn', this.record);
        this.textoRecord.setText(`Récord: ${this.record}`);
      }

      this.textoPuntos.setText(`Puntos: ${this.puntos}`);
      this.textoTiempo.setText(`Tiempo: ${this.tiempo}`);
      this.textoMensaje.setText('¡Correcto! +10 puntos (+2s)')
        .setColor('#86efac');
    } else {
      this.errores += 1;
      this.textoErrores.setText(`Errores: ${this.errores}`);
      this.textoMensaje.setText('Incorrecto. Inténtalo en la siguiente ronda')
        .setColor('#fca5a5');
    }

    this.time.delayedCall(700, () => {
      if (!this.finalizado) this.nuevaRonda();
    });
  }

  terminarJuego() {
    if (this.finalizado) return;
    this.finalizado = true;
    this.bloqueado = true;
    this.cronometro.remove();

    this.add.image(400, 300, 'perder')
      .setDisplaySize(800, 600).setAlpha(0.3);

    this.add.rectangle(400, 300, 800, 600, 0x020617, 0.8);

    this.add.text(400, 195, 'TIEMPO TERMINADO', {
      fontFamily: 'Arial', fontSize: '42px', fontStyle: 'bold',
      color: '#ffffff'
    }).setOrigin(0.5);

    this.add.text(400, 265, `Puntuación: ${this.puntos} | Aciertos: ${this.aciertos} | Errores: ${this.errores}`, {
      fontFamily: 'Arial', fontSize: '21px', color: '#bfdbfe'
    }).setOrigin(0.5);

    this.add.text(400, 310, `Mejor Récord Local: ${this.record} puntos`, {
      fontFamily: 'Arial', fontSize: '22px', fontStyle: 'bold', color: '#fde047'
    }).setOrigin(0.5);

    const boton = this.add.rectangle(400, 405, 245, 62, 0x0284c7)
      .setStrokeStyle(3, 0xffffff)
      .setInteractive({ useHandCursor: true });

    this.add.text(400, 405, 'VOLVER A JUGAR', {
      fontFamily: 'Arial', fontSize: '22px', color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    boton.on('pointerdown', () => this.scene.restart());
  }
}