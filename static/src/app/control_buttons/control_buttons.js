import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { patch } from "@web/core/utils/patch";
import { _t } from "@web/core/l10n/translation";
import { ConfirmationDialog, AlertDialog } from "@web/core/confirmation_dialog/confirmation_dialog";
import { useService } from "@web/core/utils/hooks";

patch(ControlButtons.prototype, {
    setup(){
        super.setup()
        this.dialogService = useService("dialog");
    },
    async clickCreateSaleOrder(){
        var self = this
        const order = this.pos.get_order();
        const partner = order.get_partner();
        if(!partner){
            this.dialogService.add(AlertDialog, {
                body: _t("Seleccione un cliente."),
                title: _t("Cliente Faltante"),
                confirm: () => {},
                confirmLabel: _t("Cerrar"),
            });
            return;
        }
        if(!order.get_orderlines().length){
            this.dialogService.add(AlertDialog, {
                body: _t("No hay productos para la venta a crédito."),
                title: _t("Productos Faltantes"),
                confirm: () => {},
                confirmLabel: _t("Cerrar"),
            });
            return;
        }

        // Agregar confirmación antes de crear la venta a crédito
        const confirmed = await new Promise((resolve) => {
            this.dialogService.add(ConfirmationDialog, {
                title: _t('Confirmar Venta a Crédito'),
                body: _t("¿Está seguro de que desea crear una venta a crédito para el cliente %s?", partner.name),
                confirmLabel: _t("Sí, Crear Crédito"),
                cancelLabel: _t("Cancelar"),
                confirm: () => resolve(true),
                cancel: () => resolve(false),
            });
        });

        if (!confirmed) {
            return;
        }

        const oderdetails = {};
        for (const line of order.get_orderlines()) {
            oderdetails[line.id] = { 
                product: line.get_product().id, 
                quantity: line.qty,
                price: line.price_unit,
                discount: line.discount,
            };
        }
        oderdetails['partner_id'] = order.get_partner().id
        if(order.get_total_tax() > 0){
            oderdetails['tax_amount'] = order.get_total_tax()
        }
        const result = await this.pos.data.call("sale.order", "craete_saleorder_from_pos", [oderdetails]);
        if(result){
            this.dialogService.add(AlertDialog, {
                title: _t('¡Venta a Crédito Creada!'),
                body: _t("La venta a crédito %s se ha creado exitosamente.", result.name),
                confirmLabel: _t("Aceptar"),
                confirm: () => {},
            });
            order.set_partner(false);
        }
        const lines = [];
        for (const line of order.get_orderlines()) {
            lines.push(line)
        }
        for (var l = 0; l < lines.length; l++) {
            lines[l].delete()
        }
    }
});