import aula98_m

print(aula98_m.variavel)

for i in range(10):
    print(i)
    import aula98_m # isso e um singleton ou seja, so pode existir uma instancia desse negocio enquanto roda o programa 
    # ou seja ele nao importa varias vezes o mesmo modul opor questao de eficiencia

print('Fim')

# Para recarregar o modulo usamos importlib

import importlib

for i in range(10):
    importlib.reload(aula98_m)
    print(i)

print('Fim')