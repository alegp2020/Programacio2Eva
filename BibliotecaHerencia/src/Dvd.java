public class Dvd extends ItemBiblioteca {
    private String director;

    public Dvd(String id, String titulo, String director) {
        super(id,titulo);
        this.director = director;
    }

    public String getDirector() {
        return director;
    }

    public void setDirector(String director) {
        this.director = director;
    }

    @Override
    public double calcularMulta(int dias){
        return dias*2.00;
    }

    @Override
    public int getDiasMaximosPrestamo(){
        return 3;
    }
}
