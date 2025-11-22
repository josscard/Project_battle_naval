import sys
import requests
from PyQt6.QtWidgets import (
    QApplication, QMainWindow, QWidget, QVBoxLayout, QHBoxLayout,
    QPushButton, QLabel, QLineEdit, QComboBox, QMessageBox, QTableWidget,
    QTableWidgetItem, QSpinBox, QDialog, QFormLayout
)
from PyQt6.QtCore import Qt, QTimer
from PyQt6.QtGui import QColor, QFont


class VentanaPrincipal(QMainWindow):
    """Ventana principal de la aplicación."""
    
    def __init__(self):
        super().__init__()
        self.apiUrl = "http://localhost:8000"
        self.jugadorId = None
        self.juegoId = None
        self.oponenteId = None
        self.inicializarUI()
        self.timerActualizacion = QTimer()
        self.timerActualizacion.timeout.connect(self.actualizarEstado)
    
    def inicializarUI(self):
        """Inicializa la interfaz de usuario."""
        self.setWindowTitle("Batalla Naval")
        self.setGeometry(100, 100, 1000, 700)
        
        # Widget central
        widgetCentral = QWidget()
        self.setCentralWidget(widgetCentral)
        
        # Layout principal
        layoutPrincipal = QVBoxLayout()
        
        # Sección de login
        self.seccionLogin = self.crearSeccionLogin()
        layoutPrincipal.addLayout(self.seccionLogin)
        
        # Sección de juego (inicialmente oculta)
        self.seccionJuego = self.crearSeccionJuego()
        layoutPrincipal.addLayout(self.seccionJuego)
        self.ocultarSeccionJuego()
        
        widgetCentral.setLayout(layoutPrincipal)
    
    def crearSeccionLogin(self):
        """Crea la sección de login."""
        layout = QVBoxLayout()
        
        # Título
        titulo = QLabel("Batalla Naval")
        titulo.setFont(QFont("Arial", 24, QFont.Weight.Bold))
        layout.addWidget(titulo)
        
        # Nombre del jugador
        layoutNombre = QHBoxLayout()
        layoutNombre.addWidget(QLabel("Nombre del jugador:"))
        self.inputNombre = QLineEdit()
        layoutNombre.addWidget(self.inputNombre)
        layout.addLayout(layoutNombre)
        
        # Seleccionar oponente
        layoutOponente = QHBoxLayout()
        layoutOponente.addWidget(QLabel("Seleccionar oponente:"))
        self.comboOponentes = QComboBox()
        layoutOponente.addWidget(self.comboOponentes)
        layout.addLayout(layoutOponente)
        
        # Botones
        layoutBotones = QHBoxLayout()
        
        btnCrearJugador = QPushButton("Crear Jugador")
        btnCrearJugador.clicked.connect(self.crearJugador)
        layoutBotones.addWidget(btnCrearJugador)
        
        btnActualizarOponentes = QPushButton("Actualizar Oponentes")
        btnActualizarOponentes.clicked.connect(self.actualizarOponentes)
        layoutBotones.addWidget(btnActualizarOponentes)
        
        btnIniciarPartida = QPushButton("Iniciar Partida")
        btnIniciarPartida.clicked.connect(self.iniciarPartida)
        layoutBotones.addWidget(btnIniciarPartida)
        
        layout.addLayout(layoutBotones)
        
        return layout
    
    def crearSeccionJuego(self):
        """Crea la sección del juego."""
        layout = QVBoxLayout()
        
        # Estado del juego
        layoutEstado = QHBoxLayout()
        self.labelEstado = QLabel("Estado: Esperando...")
        layoutEstado.addWidget(self.labelEstado)
        self.labelTurno = QLabel("Turno: -")
        layoutEstado.addWidget(self.labelTurno)
        layout.addLayout(layoutEstado)
        
        # Tablero del oponente
        layoutTablero = QHBoxLayout()
        
        # Tablero
        self.tableroOponente = QTableWidget()
        self.tableroOponente.setColumnCount(10)
        self.tableroOponente.setRowCount(10)
        self.tableroOponente.cellClicked.connect(self.realizarDisparo)
        layoutTablero.addWidget(self.tableroOponente)
        
        layout.addLayout(layoutTablero)
        
        # Botones de acción
        layoutAcciones = QHBoxLayout()
        btnActualizar = QPushButton("Actualizar Estado")
        btnActualizar.clicked.connect(self.actualizarEstado)
        layoutAcciones.addWidget(btnActualizar)
        
        btnSalir = QPushButton("Salir")
        btnSalir.clicked.connect(self.salirPartida)
        layoutAcciones.addWidget(btnSalir)
        
        layout.addLayout(layoutAcciones)
        
        return layout
    
    def crearJugador(self):
        """Crea un nuevo jugador."""
        nombre = self.inputNombre.text().strip()
        
        if not nombre:
            QMessageBox.warning(self, "Error", "Por favor ingresa un nombre")
            return
        
        try:
            respuesta = requests.post(
                f"{self.apiUrl}/jugador/crear",
                json={"nombre": nombre}
            )
            
            if respuesta.status_code == 200:
                datos = respuesta.json()
                self.jugadorId = datos["jugadorId"]
                QMessageBox.information(
                    self,
                    "Éxito",
                    f"Jugador creado: {datos['nombre']} (ID: {datos['jugadorId']})"
                )
                self.actualizarOponentes()
            else:
                QMessageBox.critical(self, "Error", "No se pudo crear el jugador")
        except Exception as e:
            QMessageBox.critical(self, "Error", f"Error de conexión: {str(e)}")
    
    def actualizarOponentes(self):
        """Actualiza la lista de oponentes disponibles."""
        try:
            # Aquí se podría obtener la lista de jugadores desde la API
            # Por ahora, solo mostramos un mensaje
            QMessageBox.information(self, "Info", "Lista de oponentes actualizada")
        except Exception as e:
            QMessageBox.critical(self, "Error", f"Error: {str(e)}")
    
    def iniciarPartida(self):
        """Inicia una nueva partida."""
        if self.jugadorId is None:
            QMessageBox.warning(self, "Error", "Primero crea un jugador")
            return
        
        # Por ahora, usamos jugador 1 vs jugador 2 para demostración
        try:
            respuesta = requests.post(
                f"{self.apiUrl}/juego/iniciar",
                json={"jugador1Id": 1, "jugador2Id": 2}
            )
            
            if respuesta.status_code == 200:
                datos = respuesta.json()
                self.juegoId = datos["juegoId"]
                QMessageBox.information(self, "Éxito", "Partida iniciada")
                self.mostrarSeccionJuego()
                self.actualizarEstado()
                self.timerActualizacion.start(2000)
            else:
                QMessageBox.critical(self, "Error", "No se pudo iniciar la partida")
        except Exception as e:
            QMessageBox.critical(self, "Error", f"Error: {str(e)}")
    
    def actualizarEstado(self):
        """Actualiza el estado del juego."""
        if self.juegoId is None:
            return
        
        try:
            respuesta = requests.get(f"{self.apiUrl}/juego/{self.juegoId}/estado")
            
            if respuesta.status_code == 200:
                datos = respuesta.json()
                self.labelEstado.setText(f"Estado: {datos['estado']}")
                
                # Actualizar turno
                if datos['turnoJugadorId'] == self.jugadorId:
                    self.labelTurno.setText("Turno: TU TURNO")
                else:
                    self.labelTurno.setText("Turno: Oponente")
                
                # Actualizar tablero
                self.actualizarTablero()
        except Exception as e:
            print(f"Error actualizando estado: {str(e)}")
    
    def actualizarTablero(self):
        """Actualiza la visualización del tablero."""
        if self.juegoId is None:
            return
        
        try:
            respuesta = requests.get(
                f"{self.apiUrl}/juego/{self.juegoId}/tablero-disponible/{self.jugadorId}"
            )
            
            if respuesta.status_code == 200:
                datos = respuesta.json()
                coordenadas = datos["coordenadas"]
                
                # Limpiar tablero
                for i in range(10):
                    for j in range(10):
                        item = self.tableroOponente.item(i, j)
                        if item is None:
                            item = QTableWidgetItem()
                            self.tableroOponente.setItem(i, j, item)
                        item.setText("")
                        item.setBackground(QColor("lightblue"))
                
                # Marcar disparos
                for coord in coordenadas:
                    if coord["yaDisparada"]:
                        item = self.tableroOponente.item(coord["y"], coord["x"])
                        if item is None:
                            item = QTableWidgetItem()
                            self.tableroOponente.setItem(coord["y"], coord["x"], item)
                        item.setText("X")
                        item.setBackground(QColor("red"))
        except Exception as e:
            print(f"Error actualizando tablero: {str(e)}")
    
    def realizarDisparo(self, fila, columna):
        """Realiza un disparo en las coordenadas especificadas."""
        if self.juegoId is None:
            return
        
        try:
            # Obtener el ID de la coordenada
            respuesta = requests.get(
                f"{self.apiUrl}/juego/{self.juegoId}/tablero-disponible/{self.jugadorId}"
            )
            
            if respuesta.status_code == 200:
                datos = respuesta.json()
                coordenadas = datos["coordenadas"]
                
                coordenada = next(
                    (c for c in coordenadas if c["x"] == columna and c["y"] == fila),
                    None
                )
                
                if coordenada:
                    respuestaDisparo = requests.post(
                        f"{self.apiUrl}/juego/{self.juegoId}/disparar",
                        json={
                            "jugadorId": self.jugadorId,
                            "coordenadaId": coordenada["coordenadaId"]
                        }
                    )
                    
                    if respuestaDisparo.status_code == 200:
                        resultado = respuestaDisparo.json()
                        QMessageBox.information(
                            self,
                            "Resultado",
                            resultado["mensaje"]
                        )
                        self.actualizarEstado()
                    else:
                        QMessageBox.warning(
                            self,
                            "Error",
                            "No se pudo realizar el disparo"
                        )
        except Exception as e:
            QMessageBox.critical(self, "Error", f"Error: {str(e)}")
    
    def mostrarSeccionJuego(self):
        """Muestra la sección del juego."""
        self.seccionLogin.itemAt(0).widget().hide() if self.seccionLogin.itemAt(0).widget() else None
        for i in range(self.seccionLogin.count()):
            widget = self.seccionLogin.itemAt(i).widget()
            if widget:
                widget.hide()
    
    def ocultarSeccionJuego(self):
        """Oculta la sección del juego."""
        pass
    
    def salirPartida(self):
        """Sale de la partida actual."""
        self.timerActualizacion.stop()
        self.juegoId = None
        self.mostrarSeccionLogin()
    
    def mostrarSeccionLogin(self):
        """Muestra la sección de login."""
        for i in range(self.seccionLogin.count()):
            widget = self.seccionLogin.itemAt(i).widget()
            if widget:
                widget.show()


def main():
    """Función principal."""
    app = QApplication(sys.argv)
    ventana = VentanaPrincipal()
    ventana.show()
    sys.exit(app.exec())


if __name__ == "__main__":
    main()
