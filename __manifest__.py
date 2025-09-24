{
    'name': 'Crear Orden de Venta desde POS',
    'version': '18.0.0.1',
    'category': 'Ventas/Punto de Venta',
    'summary': 'Crear orden de venta desde la pantalla de POS y ver las órdenes de venta creadas desde POS',
    'author': 'Adderly Marte - RENACE.TECH',
    'description': '''
        Módulo que permite crear órdenes de venta directamente desde el punto de venta (POS)
        y visualizar las órdenes de venta generadas desde la interfaz de POS.
    ''',
    'website': 'https://renace.tech',
    'support': 'adderlymarte@renace.tech',
    'depends': ['point_of_sale', 'sale_management','web','pos_sale'],
    "data": ['views/res_config_settings.xml'],
    'assets': {
        'point_of_sale._assets_pos': [
            "/create_sale_from_pos/static/src/app/control_buttons/control_buttons.xml",
            "/create_sale_from_pos/static/src/app/control_buttons/control_buttons.js",
            "/create_sale_from_pos/static/src/overrides/models/pos_store.js",
        ],
    },
    'images': ['static/images/screen_image.png'],
    'price': 00.00,
    'currency': "USD",
    'application': True,
    'installable': True,
    'auto_install': False,
    'license': 'OPL-1',
}
