class ShipType:
    """Define un tipo de barco con su tamaño y cantidad."""
    
    def __init__(self, typeId, name, size, quantity):
        self.typeId = typeId
        self.name = name
        self.size = size
        self.quantity = quantity
