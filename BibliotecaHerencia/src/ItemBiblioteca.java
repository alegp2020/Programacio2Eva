public abstract class ItemBiblioteca {
    private String id;
    private String titulo;
    private boolean estadoPrestado;

    //constructores
    public ItemBiblioteca(String id, String titulo) {
        this.id = id;
        this.titulo = titulo;
        this.estadoPrestado = false;
    }

    //Getters y Setters

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }
    public String getTitulo() {
        return titulo;
    }
    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }
    public boolean isEstadoPrestado() {
        return estadoPrestado;
    }

    public void setEstadoPrestado(boolean estadoPrestado) {
        this.estadoPrestado = estadoPrestado;
    }

    //Metodo prestar
    public void prestar(){
        this.estadoPrestado = true;
    }
    //metodo devolver
    public void devolver(){
        this.estadoPrestado = false;
    }

    //metodos abstractos

    public abstract double calcularMulta(int diasRetraso);
    public abstract int getDiasMaximosPrestamo();

}
