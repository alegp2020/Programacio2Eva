public class Revista extends ItemBiblioteca {
    private int numeroEdicion;

    public Revista(String id, String titulo, int numeroEdicion) {
        super(id,titulo);
        this.numeroEdicion = numeroEdicion;
    }

    public int getNumeroEdicion() {
        return numeroEdicion;
    }

    public void setNumeroEdicion(int numeroEdicion) {
        this.numeroEdicion = numeroEdicion;
    }

    @Override
    public double calcularMulta(int dias){
        return dias*1.00;
    }

    @Override
    public int getDiasMaximosPrestamo(){
        return 7;
    }
}
