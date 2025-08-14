# O primeiro modulo importado é o main
try:
    import sys 
    # sys.path.append('/home')
    sys.path.append('Users\Gabriel\Documents')
except ModuleNotFoundError:
    ...

import aula97_m

import modulo_python

print('Este modulo se chama', __name__)
print(*sys.path, sep='\n')
